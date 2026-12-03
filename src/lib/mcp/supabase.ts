import { createClient } from "@supabase/supabase-js";
import type { ToolContext } from "@lovable.dev/mcp-js";
type Runtime = typeof globalThis & { Deno?: { env?: { get?: (key: string) => string | undefined } }; process?: { env?: Record<string, string | undefined> } };
const env = (key: string) => { const runtime = globalThis as Runtime; return runtime.Deno?.env?.get?.(key) ?? runtime.process?.env?.[key]; };
const configured = (keys: string[]) => keys.map(env).find(value => value?.trim())?.trim();
function url() { const value = configured(["SUPABASE_URL", "VITE_SUPABASE_URL"]); if (!value) throw new Error("Database URL unavailable"); return value; }
function key() {
  const direct = configured(["SUPABASE_PUBLISHABLE_KEY", "VITE_SUPABASE_PUBLISHABLE_KEY"]);
  if (direct) return direct;
  try {
    const parsed: unknown = JSON.parse(env("SUPABASE_PUBLISHABLE_KEYS") ?? "{}");
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const keys = parsed as Record<string, unknown>;
      const value = [keys.default, ...Object.values(keys)].find((v): v is string => typeof v === "string" && v.trim().startsWith("sb_publishable_"));
      if (value) return value.trim();
    }
  } catch { /* fall back to the legacy public key */ }
  const legacy = configured(["SUPABASE_ANON_KEY", "VITE_SUPABASE_ANON_KEY"]);
  if (!legacy) throw new Error("Database public key unavailable");
  return legacy;
}
export function supabaseForUser(ctx: ToolContext) {
  const token = ctx.getToken();
  if (!token || !ctx.isAuthenticated()) throw new Error("Sign in required");
  return createClient(url(), key(), { global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false, autoRefreshToken: false } });
}
