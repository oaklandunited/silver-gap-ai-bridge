import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2 } from "lucide-react";
import FreeToolsLayout from "@/components/FreeToolsLayout";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Progress } from "@/components/ui/progress";
import { assessSkills, skillQuestions } from "@/lib/free-tools";
import { trainingCourses } from "@/data/trainingCourses";

export default function AISkillsCheck() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (step > 0 || showResults) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView({ block: "center" });
    }
  }, [step, showResults]);
  const question = skillQuestions[step];
  const result = showResults ? assessSkills(answers) : null;
  const course = trainingCourses.find((c) => c.slug === "chatgpt-mastery");
  const lesson = result ? course?.lessons[result.lesson - 1] : undefined;
  const restart = () => { setStep(0); setAnswers({}); setShowResults(false); };
  return <FreeToolsLayout title="AI Skills Check" description="Eight everyday work scenarios. Discover what you already know and where to practice next. No account or email required.">
    {result ? <div className="space-y-8">
      <div className="border-b border-border pb-8">
        <p className="font-semibold text-primary mb-2">Your learning guide — not a certification</p>
        <h2 ref={heading} tabIndex={-1} className="text-3xl font-bold outline-none">{result.correct} of {result.total} scenarios answered correctly</h2>
        <p className="mt-3 text-muted-foreground">This short check suggests a starting point, not a complete measure of your proficiency. Hands-on practice is the next step.</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <section aria-labelledby="strengths"><h3 id="strengths" className="text-2xl font-bold mb-4">Your strengths</h3>
          {result.strengths.length ? <ul className="space-y-4">{result.strengths.map((area) => <li key={area.id} className="flex gap-3"><CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-1" aria-hidden="true" /><div><p className="font-semibold">{area.name}</p><p className="text-muted-foreground">{area.correct} of {area.total} correct</p></div></li>)}</ul> : <p className="text-muted-foreground">No area had both answers correct yet. You have a clear starting point below—these habits improve with practice.</p>}
        </section>
        <section aria-labelledby="gaps"><h3 id="gaps" className="text-2xl font-bold mb-4">Where to practice</h3>
          {result.gaps.length ? <ul className="space-y-4">{result.gaps.map((area) => <li key={area.id}><p className="font-semibold">{area.name} · {area.correct} of {area.total}</p><p className="text-muted-foreground">{area.takeaway}</p></li>)}</ul> : <p className="text-muted-foreground">No gaps showed up in these scenarios. Try putting the habits into practice with a low-risk weekly task.</p>}
        </section>
      </div>
      <section className="border-y border-border py-8" aria-labelledby="recommendation">
        <p className="text-base font-semibold text-primary mb-2">Recommended next lesson</p>
        <h3 id="recommendation" className="text-2xl font-bold">{lesson?.title}</h3>
        <p className="mt-3 mb-5 text-muted-foreground">{result.recommendation} These habits apply across ChatGPT (OpenAI), Claude, Perplexity, Microsoft Copilot, Google Gemini, and Apple Intelligence; start with the ChatGPT &amp; OpenAI lesson plan and slides, or pick another platform in the curriculum.</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="accent" asChild className="text-base h-auto min-h-12 whitespace-normal"><Link to={`/training/chatgpt-mastery?lesson=${result.lesson}&view=plan`}>Open recommended lesson<ArrowRight aria-hidden="true" /></Link></Button>
          <Button variant="outline" asChild className="text-base h-auto min-h-12 whitespace-normal"><Link to="/#curriculum">Browse all platforms<ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
      <section><h3 className="text-2xl font-bold mb-5">Review your answers</h3>
        <div className="divide-y divide-border">{skillQuestions.map((q, i) => <details key={q.id} className="py-4"><summary className="cursor-pointer font-medium focus-visible:outline-ring">{i + 1}. {q.question} <span className="text-muted-foreground">— {answers[q.id] === q.correct ? "Correct" : "Practice this"}</span></summary><div className="pt-4 space-y-2"><p>Your answer: {q.options[answers[q.id]]}</p>{answers[q.id] !== q.correct && <p className="font-semibold">Better choice: {q.options[q.correct]}</p>}<p className="text-muted-foreground">{q.explanation}</p></div></details>)}</div>
      </section>
      <div className="flex flex-wrap gap-3"><Button variant="outline" onClick={restart} className="text-base min-h-12"><RotateCcw aria-hidden="true" />Try again</Button><Button asChild className="text-base min-h-12"><Link to="/prompt-builder">Practice a prompt<ArrowRight aria-hidden="true" /></Link></Button></div>
    </div> : <div className="max-w-3xl mx-auto">
      <div className="flex flex-wrap justify-between gap-2 text-base mb-3"><p className="font-semibold">Question {step + 1} of {skillQuestions.length}</p><p className="text-muted-foreground">About 5 minutes</p></div>
      <Progress value={step / skillQuestions.length * 100} aria-label="Assessment progress" className="h-2 mb-8" />
      <h2 id="question-heading" ref={heading} tabIndex={-1} className="text-2xl md:text-3xl leading-snug font-bold mb-6 outline-none">{question.question}</h2>
      <RadioGroup key={question.id} aria-labelledby="question-heading" value={answers[question.id]?.toString() ?? ""} onValueChange={(value) => setAnswers((previous) => ({ ...previous, [question.id]: Number(value) }))} className="gap-3">
        {question.options.map((option, i) => <label key={option} htmlFor={`${question.id}-${i}`} className={`flex items-start gap-4 rounded-md border p-5 cursor-pointer transition-colors ${answers[question.id] === i ? "border-primary bg-secondary" : "border-border bg-card hover:bg-muted"}`}><RadioGroupItem id={`${question.id}-${i}`} value={String(i)} className="h-5 w-5 mt-1 shrink-0" /><span className="text-lg">{option}</span></label>)}
      </RadioGroup>
      <div className="mt-8 flex justify-between gap-3"><Button variant="outline" disabled={step === 0} onClick={() => setStep((current) => current - 1)} className="text-base min-h-12"><ArrowLeft aria-hidden="true" />Back</Button><Button variant="accent" disabled={answers[question.id] === undefined} onClick={() => step === skillQuestions.length - 1 ? setShowResults(true) : setStep((current) => current + 1)} className="text-base min-h-12">{step === skillQuestions.length - 1 ? "See my results" : "Next"}<ArrowRight aria-hidden="true" /></Button></div>
      <p className="mt-6 text-base text-muted-foreground">A learning guide, not a certification. Your answers stay in this page and are cleared when you leave or reload.</p>
    </div>}
  </FreeToolsLayout>;
}