import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Send, Sparkles, User } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { PageLoading } from "@/components/PageLoading";

interface Msg {
  role: "user" | "assistant";
  content: string;
}

const starters = [
  "How do Projects, Spaces, and NotebookLM keep my work organized and private?",
  "How do I write a prompt—and use Canvas or Artifacts—to refine a draft?",
  "What should I check before connecting work apps or trying an AI agent like Cowork or Operator?",
  "How do I choose between ChatGPT (OpenAI), Claude, Perplexity, Copilot, Gemini, and Apple Intelligence?",
];

const AskCoach = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!authLoading && !user) navigate("/auth");
  }, [user, authLoading, navigate]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  const send = async (text: string) => {
    const question = text.trim();
    if (!question || streaming) return;

    const history: Msg[] = [...messages, { role: "user", content: question }];
    setMessages(history);
    setInput("");
    setStreaming(true);

    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ask-coach`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ messages: history }),
        },
      );

      if (!res.ok || !res.body) {
        const detail = await res.json().catch(() => ({}));
        throw new Error(detail.error || "The AI coach couldn't answer just now.");
      }

      setMessages([...history, { role: "assistant", content: "" }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === "[DONE]") continue;
          try {
            const { delta } = JSON.parse(payload);
            if (typeof delta === "string") {
              answer += delta;
              setMessages([...history, { role: "assistant", content: answer }]);
            }
          } catch {
            // ignore
          }
        }
      }

      if (!answer.trim()) {
        setMessages([
          ...history,
          {
            role: "assistant",
            content:
              "I couldn't put an answer together this time. Please try asking again, or email info@thesilvergap.com.",
          },
        ]);
      }
    } catch (error: any) {
      setMessages(history);
      toast({
        title: "Couldn't get an answer",
        description: error?.message ?? "Please try again in a moment.",
        variant: "destructive",
      });
    } finally {
      setStreaming(false);
    }
  };

  if (authLoading) {
    return <PageLoading label="Loading your coach…" />;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto flex items-center justify-between gap-4 h-16 px-6">
          <Link
            to="/dashboard"
            className="text-sm font-medium text-muted-foreground hover:text-foreground inline-flex items-center gap-2 min-h-11"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portal
          </Link>
          <Wordmark
            showMark
            className="font-serif text-lg font-bold text-foreground hidden sm:inline-flex"
            accentClassName="text-orange"
          />
        </div>
      </header>

      <main className="container mx-auto max-w-3xl px-6 py-10 space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-serif text-foreground">Ask a question</h1>
          <p className="text-muted-foreground mt-2 text-lg">
            Ask our AI study assistant anything about your workshops. Responses are grounded in your training materials in plain English — always double-check important details.
          </p>
        </div>

        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Try one of these</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {starters.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="text-left text-base rounded-lg border border-border bg-card p-4 hover:border-accent transition-colors text-card-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-5">
          {messages.map((m, i) => (
            <Card key={i} className={m.role === "user" ? "bg-muted border-transparent" : ""}>
              <CardContent className="pt-6 flex gap-4">
                <div className="mt-1 shrink-0">
                  {m.role === "user" ? (
                    <User className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <Sparkles className="h-5 w-5 text-accent" />
                  )}
                </div>
                {m.role === "user" ? (
                  <p className="text-lg text-foreground whitespace-pre-wrap">{m.content}</p>
                ) : (
                  <div className="prose prose-slate max-w-none text-lg prose-headings:font-serif prose-a:text-accent">
                    <ReactMarkdown>{m.content || "Thinking..."}</ReactMarkdown>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          <div ref={bottomRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="sticky bottom-4 space-y-3 bg-card border border-border rounded-lg p-4"
        >
          <label htmlFor="question" className="text-sm font-medium text-card-foreground">
            Your question
          </label>
          <Textarea
            id="question"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={3}
            maxLength={2000}
            placeholder="For example: How do I ask ChatGPT, Claude, or Perplexity to summarize a long document?"
            className="text-lg"
          />
          <div className="flex items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              Never include private client details or personal data in your question.
            </p>
            <Button type="submit" variant="accent" disabled={streaming || !input.trim()}>
              {streaming ? "Answering..." : (<><Send className="h-4 w-4 mr-2" /> Ask</>)}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default AskCoach;
