import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";
export default defineTool({
  name: "list_contact_messages", title: "Read contact messages", description: "Read recent contact inquiries; only app admins can use this tool.",
  inputSchema: { limit: z.number().int().min(1).max(25).default(10).describe("Number of recent messages to read, up to 25.") }, annotations: { readOnlyHint: true, openWorldHint: false },
  handler: async ({ limit }, ctx) => {
    const db = await supabaseForUser(ctx);
    const userId = ctx.getUserId();
    const { data: admin, error: roleError } = await db.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (roleError || !admin) return { content: [{ type: "text", text: "Admin access required" }], isError: true };
    const { data, error } = await db.from("contact_submissions").select("id,first_name,last_name,email,message,email_sent,created_at").order("created_at", { ascending: false }).limit(limit);
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };
    return { content: [{ type: "text", text: JSON.stringify(data ?? []) }] };
  },
});
