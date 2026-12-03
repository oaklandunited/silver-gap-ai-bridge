import { useEffect, useState } from "react";
import { useWebMCP } from "use-webmcp-tool";
import { supabase } from "@/integrations/supabase/client";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";
import { Button } from "@/components/ui/button";
import { Mail, RefreshCw } from "lucide-react";

interface ContactMessage {
  id: string; first_name: string; last_name: string; email: string;
  message: string; email_sent: boolean; created_at: string;
}

export default function AdminMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    setLoading(true);
    setError("");
    const { data, error: failure } = await supabase.from("contact_submissions")
      .select("id,first_name,last_name,email,message,email_sent,created_at")
      .order("created_at", { ascending: false });
    if (failure) setError("Could not load messages. Please try again.");
    else setMessages(data ?? []);
    setLoading(false);
  };
  useEffect(() => { void load(); }, []);
  useWebMCP({
    name: "list_contact_messages", description: "List contact messages currently shown on this admin page.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    execute: () => runWebMCPTool("list_contact_messages", () => {
      if (loading) return "Messages are loading.";
      if (error) throw new Error(error);
      return messages.length ? messages.map(item => `${item.id}: ${item.first_name} ${item.last_name} <${item.email}> — ${item.message}`).join("\n") : "No contact messages shown.";
    }),
  });
  useWebMCP({
    name: "refresh_contact_messages", description: "Reload the contact messages on this admin page.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    execute: () => runWebMCPTool("refresh_contact_messages", async () => { await load(); return "Messages refreshed."; }),
  });
  return <div className="space-y-6">
    <div className="flex items-center justify-between gap-4">
      <h1 className="text-2xl font-bold font-serif text-foreground">Contact Messages</h1>
      <Button variant="outline" size="icon" aria-label="Refresh messages" title="Refresh messages" disabled={loading} onClick={() => void load()}><RefreshCw className="h-4 w-4" /></Button>
    </div>
    {loading ? <p className="text-muted-foreground">Loading messages...</p> : error ? <p role="alert" className="text-destructive">{error}</p> : messages.length === 0 ? <p className="text-muted-foreground">No contact messages yet.</p> : <div className="divide-y divide-border">
      {messages.map(item => <article key={item.id} className="py-6 first:pt-0 space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-lg font-semibold text-foreground break-words">{item.first_name} {item.last_name}</h2>
            <a className="text-accent underline break-all" href={`mailto:${item.email}`}>{item.email}</a>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>{new Date(item.created_at).toLocaleString()}</p>
            <p>{item.email_sent ? "Owner email sent" : "Saved · owner email not sent"}</p>
          </div>
        </div>
        <p className="whitespace-pre-wrap break-words text-foreground">{item.message}</p>
        <Button asChild variant="outline" size="sm"><a href={`mailto:${item.email}`}><Mail className="h-4 w-4 mr-2" />Reply by email</a></Button>
      </article>)}
    </div>}
  </div>;
}