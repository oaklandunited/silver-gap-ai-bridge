import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type Details = { client?: { name?: string; client_name?: string; redirect_uri?: string }; scope?: string; scopes?: string[]; redirect_uri?: string; redirect_url?: string; redirect_to?: string };
type OAuthResult = { data: Details | null; error: { message: string } | null };
const oauth = () => (supabase.auth as unknown as { oauth: {
  getAuthorizationDetails(id: string): Promise<OAuthResult>;
  approveAuthorization(id: string): Promise<OAuthResult>;
  denyAuthorization(id: string): Promise<OAuthResult>;
} }).oauth;

export default function OAuthConsent() {
  const [params] = useSearchParams();
  const id = params.get("authorization_id") ?? "";
  const [details, setDetails] = useState<Details | null>(null);
  const [account, setAccount] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    void (async () => {
      if (!id) return setError("This connection request is missing or has expired.");
      const { data: session } = await supabase.auth.getSession();
      if (!session.session) {
        window.location.replace(`/auth?next=${encodeURIComponent(window.location.pathname + window.location.search + window.location.hash)}`);
        return;
      }
      setAccount(session.session.user.email ?? "your account");
      try {
        const { data, error: failure } = await oauth().getAuthorizationDetails(id);
        if (!active) return;
        if (failure) return setError("This connection request could not be loaded. It may have expired.");
        const immediate = data?.redirect_url ?? data?.redirect_to;
        if (immediate && !data?.client) return window.location.assign(immediate);
        setDetails(data);
      } catch { if (active) setError("The sign-in service is unavailable. Please try again."); }
    })();
    return () => { active = false; };
  }, [id]);
  const decide = async (approve: boolean) => {
    setBusy(true); setError("");
    try {
      const { data, error: failure } = approve ? await oauth().approveAuthorization(id) : await oauth().denyAuthorization(id);
      const target = data?.redirect_url ?? data?.redirect_to;
      if (failure || !target) throw new Error();
      window.location.assign(target);
    } catch { setBusy(false); setError(approve ? "Could not approve this connection. Please try again." : "Could not cancel this connection. Please try again."); }
  };
  const client = details?.client?.name ?? details?.client?.client_name ?? "This assistant";
  const scopes = details?.scopes ?? details?.scope?.split(" ").filter(Boolean) ?? [];
  return <main className="min-h-screen bg-background px-6 py-16 flex items-center justify-center">
    <Card className="w-full max-w-lg"><CardHeader>
      <CardTitle className="text-2xl">{details ? `Connect ${client} to The Silver Gap` : "Connect an assistant"}</CardTitle>
      <CardDescription>{details ? `${client} will be able to use this app as you.` : error ? "" : "Loading connection request..."}</CardDescription>
    </CardHeader><CardContent className="space-y-5">
      {error && <p role="alert" className="text-destructive">{error}</p>}
      {details && <>
        <p>Signed in as <strong>{account}</strong>.</p>
        <Button variant="ghost" disabled={busy} onClick={async () => { await supabase.auth.signOut(); window.location.reload(); }}>Switch account</Button>
        {(details.redirect_uri ?? details.client?.redirect_uri) && <p className="break-all text-muted-foreground">Returns to: {details.redirect_uri ?? details.client?.redirect_uri}</p>}
        <ul className="list-disc pl-6 space-y-2">{scopes.map(scope => <li key={scope}>{scope === "openid" ? "Confirm your signed-in identity" : scope === "email" ? "Share your email address" : scope === "profile" ? "Share your basic profile" : `Additional permission requested: ${scope}`}</li>)}<li>Read workshops, your enrollments, and materials you can already access.</li><li>If you are an admin, read recent contact messages.</li></ul>
        <p className="text-muted-foreground">This does not bypass this app's permissions or backend policies.</p>
        <div className="flex flex-col sm:flex-row gap-3"><Button variant="accent" disabled={busy} onClick={() => void decide(true)}>Approve</Button><Button variant="outline" disabled={busy} onClick={() => void decide(false)}>Cancel connection</Button></div>
      </>}
    </CardContent></Card>
  </main>;
}