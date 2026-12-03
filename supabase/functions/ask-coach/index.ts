// Streams beginner-friendly answers grounded in the workshop training materials.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.57.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const stringify = (value: unknown, depth = 0): string => {
  if (value === null || value === undefined) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map((v) => `- ${stringify(v, depth + 1)}`).join("\n");
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => `${k}: ${stringify(v, depth + 1)}`)
      .join("\n");
  }
  return "";
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      return new Response(JSON.stringify({ error: "AI is not configured yet." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const authHeader = req.headers.get("Authorization");
    if (!authHeader) {
      return new Response(JSON.stringify({ error: "Please sign in to ask a question." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } },
    );

    const { data: userData } = await supabase.auth.getUser();
    if (!userData?.user) {
      return new Response(JSON.stringify({ error: "Please sign in to ask a question." }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = await req.json();
    const messages: { role: string; content: string }[] = Array.isArray(body?.messages) ? body.messages : [];
    const question = String(messages.at(-1)?.content ?? "").slice(0, 2000);
    if (!question.trim()) {
      return new Response(JSON.stringify({ error: "Please type a question first." }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const [{ data: workshops }, { data: materials }] = await Promise.all([
      supabase.from("workshops").select("title, slug, description").eq("is_active", true),
      supabase.from("training_materials").select("title, type, content, workshop_id, sort_order").order("sort_order"),
    ]);

    const context = [
      "WORKSHOPS:",
      (workshops ?? []).map((w: any) => `${w.title} — ${w.description ?? ""}`).join("\n"),
      "",
      "TRAINING MATERIALS:",
      (materials ?? [])
        .map((m: any) => `## ${m.title} (${m.type})\n${stringify(m.content).slice(0, 4000)}`)
        .join("\n\n"),
    ].join("\n").slice(0, 120000);

    const systemPrompt = `You are the AI coach for The Silver Gap, an AI training company for experienced professionals aged 45-70.

Answer questions using ONLY the training materials and workshop information below. If the answer is not covered there, say so plainly and suggest emailing info@thesilvergap.com or calling (561) 916-5554.

How to answer:
- Warm, calm, encouraging. Never condescending.
- Zero jargon. If a technical term is unavoidable, define it in one short sentence.
- Short paragraphs and simple numbered steps. Use markdown headings and lists.
- Always mention the workshop or material your answer comes from.
- Privacy first: when a question touches sharing information with AI tools, restate the Golden Rule — never paste anything into an AI tool that you wouldn't email to a stranger.
- Keep answers under roughly 350 words.

TRAINING CONTENT:
${context}`;

    const input = [
      ...messages.slice(-10).map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: [
          {
            type: m.role === "assistant" ? "output_text" : "input_text",
            text: String(m.content ?? "").slice(0, 4000),
          },
        ],
      })),
    ];

    const aiRes = await fetch("https://ai.gateway.lovable.dev/v1/responses", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Lovable-API-Key": LOVABLE_API_KEY,
        "X-Lovable-AIG-SDK": "fetch",
      },
      body: JSON.stringify({
        model: "openai/gpt-6-astra",
        instructions: systemPrompt,
        input,
        stream: true,
        store: false,
        reasoning: { effort: "low", summary: "auto" },
      }),
    });

    if (!aiRes.ok || !aiRes.body) {
      const detail = await aiRes.text();
      const message =
        aiRes.status === 429
          ? "Lots of questions right now — please try again in a moment."
          : aiRes.status === 402
            ? "The AI coach is temporarily unavailable. Please contact us and we'll help."
            : "The AI coach couldn't answer just now. Please try again.";
      console.error("gateway error", aiRes.status, detail);
      return new Response(JSON.stringify({ error: message }), {
        status: aiRes.status,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Re-emit only the answer text as a simple SSE stream of {delta} chunks.
    const reader = aiRes.body.getReader();
    const decoder = new TextDecoder();
    const encoder = new TextEncoder();
    let buffer = "";

    const stream = new ReadableStream({
      async start(controller) {
        try {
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
                const event = JSON.parse(payload);
                if (event.type === "response.output_text.delta" && typeof event.delta === "string") {
                  controller.enqueue(encoder.encode(`data: ${JSON.stringify({ delta: event.delta })}\n\n`));
                }
              } catch {
                // ignore non-JSON keepalives
              }
            }
          }
          controller.enqueue(encoder.encode("data: [DONE]\n\n"));
          controller.close();
        } catch (error) {
          console.error("stream error", error);
          controller.error(error);
        }
      },
      cancel: (reason) => reader.cancel(reason),
    });

    return new Response(stream, {
      headers: {
        ...corsHeaders,
        "Content-Type": "text/event-stream",
        "Cache-Control": "no-cache",
        Connection: "keep-alive",
      },
    });
  } catch (error) {
    console.error("ask-coach failure", error);
    return new Response(JSON.stringify({ error: "Something went wrong. Please try again." }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
