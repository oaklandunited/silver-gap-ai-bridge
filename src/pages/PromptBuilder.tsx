import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Copy, RotateCcw, FileText } from "lucide-react";
import FreeToolsLayout from "@/components/FreeToolsLayout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { buildPrompt, examplePrompt, type PromptParts } from "@/lib/free-tools";

const fields = [
  { key: "context" as const, title: "Context", question: "Who is this for, and what should AI know?", hint: "Describe your role, the audience, and the situation. Use fictional or public details.", placeholder: "I lead a small team preparing a fictional office move. The audience is five colleagues…" },
  { key: "task" as const, title: "Task", question: "What one thing do you want AI to do?", hint: "Choose a clear action: draft, summarize, compare, explain, or outline. Add any limits.", placeholder: "Draft a meeting agenda covering timing, responsibilities, and unresolved questions…" },
  { key: "format" as const, title: "Format", question: "How should the answer look?", hint: "Specify bullets, a table, an email, or an outline. Include length and tone if useful.", placeholder: "Five bullet points with one question each. Clear and friendly…" },
];
const emptyParts: PromptParts = { context: "", task: "", format: "" };
export default function PromptBuilder() {
  const [parts, setParts] = useState<PromptParts>(emptyParts);
  const [step, setStep] = useState(0);
  const [copyStatus, setCopyStatus] = useState("");
  const field = fields[step];
  const prompt = buildPrompt(parts);
  const update = (value: string) => { setParts((old) => ({ ...old, [field.key]: value })); setCopyStatus(""); };
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt); setCopyStatus("Prompt copied."); }
    catch { setCopyStatus("Copy wasn't available. Select the prompt below and copy it manually."); }
  };
  return <FreeToolsLayout title="Prompt Builder" description="Context + Task + Format. Turn a work task into a clear request for a better first draft.">
    <div className="border-l-4 border-primary pl-5 mb-8 text-base">
      <p className="font-semibold">The Golden Rule</p><p className="text-muted-foreground">Never paste anything into an AI tool that you wouldn't email to a stranger. Follow workplace policies and use approved tools.</p>
    </div>
    <div className="grid lg:grid-cols-2 gap-10 items-start">
      <section aria-label="Build your prompt">
        <div className="flex gap-2 mb-8" aria-label="Prompt steps">{fields.map((item, i) => <Button key={item.key} variant={step === i ? "default" : "outline"} onClick={() => setStep(i)} aria-current={step === i ? "step" : undefined} className="flex-1 px-2 h-auto min-h-12 text-base whitespace-normal">{i + 1}. {item.title}</Button>)}</div>
        <p className="text-base font-semibold text-primary mb-2">Step {step + 1} of 3</p>
        <h2 className="text-2xl font-bold mb-3">{field.question}</h2>
        <p id="field-hint" className="text-muted-foreground mb-5">{field.hint}</p>
        <label htmlFor="prompt-part" className="block font-semibold mb-2">Your {field.title.toLowerCase()}</label>
        <Textarea id="prompt-part" value={parts[field.key]} onChange={(e) => update(e.target.value)} aria-describedby="field-hint" placeholder={field.placeholder} maxLength={2000} className="min-h-48 text-lg" />
        <div className="flex justify-between gap-3 mt-5"><Button variant="outline" onClick={() => setStep((i) => i - 1)} disabled={step === 0} className="min-h-12 text-base"><ArrowLeft aria-hidden="true" />Back</Button>{step < 2 && <Button variant="accent" onClick={() => setStep((i) => i + 1)} disabled={!parts[field.key].trim()} className="min-h-12 text-base">Next<ArrowRight aria-hidden="true" /></Button>}</div>
        <div className="flex flex-wrap gap-3 mt-8"><Button variant="outline" onClick={() => { setParts(examplePrompt); setStep(0); setCopyStatus(""); }} className="min-h-12 text-base"><FileText aria-hidden="true" />Use a safe example</Button><Button variant="ghost" onClick={() => { setParts(emptyParts); setStep(0); setCopyStatus(""); }} className="min-h-12 text-base"><RotateCcw aria-hidden="true" />Start over</Button></div>
      </section>
      <section aria-labelledby="prompt-output" className="rounded-lg border border-border bg-card p-5 md:p-6 min-w-0">
        <h2 id="prompt-output" className="text-2xl font-bold mb-4">Your prompt</h2>
        <Textarea aria-label="Your copyable prompt" readOnly value={prompt} placeholder="Complete Context, Task, and Format to see your prompt here." className="min-h-80 text-base bg-background resize-y" />
        <Button onClick={copy} disabled={!prompt} className="mt-5 min-h-12 text-base w-full"><Copy aria-hidden="true" />Copy prompt</Button>
        <p role="status" className="text-base min-h-7 mt-3">{copyStatus}</p>
        <p className="text-base text-muted-foreground">Review your details before pasting into an approved AI tool. Check the answer before using it.</p>
      </section>
    </div>
    <div className="mt-10 pt-6 border-t border-border text-base text-muted-foreground space-y-3"><p>No paid AI connection. This builder assembles your words locally; it doesn't send them to an AI service or save them. Leaving or reloading clears your draft.</p><Link to="/training/chatgpt-mastery?lesson=2&view=plan" className="text-primary underline underline-offset-4">Explore the Context + Task + Format lesson</Link></div>
  </FreeToolsLayout>;
}