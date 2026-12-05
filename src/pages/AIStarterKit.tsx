import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CheckCircle, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { trackMetaLead } from "@/lib/metaPixel";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const PDF_URL = "/downloads/AI_Starter_Kit_The_Silver_Gap.pdf";

const EMAIL_REGEX = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const useCases = [
  "Draft professional emails — paste in your bullet points, ask AI to write a polished version",
  "Summarize long documents — use a public report (or an approved workplace tool) to get a 3-paragraph summary",
  "Prepare meeting agendas — describe the meeting goals and attendees, get a structured agenda",
  "Proofread your writing — paste text and ask AI to check grammar, tone, and clarity",
  "Research unfamiliar topics — ask AI to explain a concept at a level you choose",
  "Create checklists — describe a process and ask for a step-by-step checklist",
  "Brainstorm ideas — give AI your challenge and ask for 10 creative approaches",
  "Translate jargon — paste technical language and ask for plain-English explanations",
  "Write social media posts — describe your message and target audience for draft posts",
  "Compare options — list two or more choices and ask AI to create a pros-and-cons table",
];

const privacyDos = [
  "Follow the Golden Rule — only enter information you'd share with an outside party unless your organization approved the tool for it",
  "Use general templates — ask for frameworks, outlines, and structures without sensitive details",
  "Anonymize before sharing — change names, companies, and specifics to fictional equivalents",
  "Check your company's AI policy and account settings first — know what's approved and whether training is turned off",
  "Review app connector permissions and verify important facts, numbers, and citations before acting on AI output",
];

const privacyDonts = [
  "Paste confidential contracts, financials, or legal documents into unapproved or personal AI accounts",
  "Share employee personal data (SSNs, salaries, performance reviews) outside approved enterprise tools",
  "Input client proprietary information without explicit permission",
  "Assume every AI account has the same privacy rules — personal plans and business plans handle data differently",
  "Share passwords, API keys, or security credentials, or let an AI agent send messages or change files without your review",
];

const promptSteps = [
  {
    step: "Context",
    description: "Tell AI who you are and what situation you're in",
    example: "\"I'm a senior project manager at a mid-size construction company...\"",
  },
  {
    step: "Task",
    description: "Clearly state what you want AI to do",
    example: "\"Write a professional email to my team announcing the new timeline...\"",
  },
  {
    step: "Format",
    description: "Specify how you want the output structured",
    example: "\"Keep it under 200 words, use bullet points for the key dates, and end with next steps.\"",
  },
];

const AIStarterKit = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [website, setWebsite] = useState("");
  const submissionId = useRef(crypto.randomUUID());

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || trimmedName.length > 200) {
      setError("Please enter your name.");
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail) || trimmedEmail.length > 255) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    try {
      const { data, error: signupError } = await supabase.functions.invoke("starter-kit-signup", {
        body: { name: trimmedName, email: trimmedEmail, submissionId: submissionId.current, website },
      });
      if (signupError || !data?.ok) {
        setError("We couldn't save your signup right now. Please try again.");
        return;
      }
      setEmailSent(data.emailSent === true);
      setSubmitted(true);
      await trackMetaLead();
    } catch {
      setError("We couldn't save your signup right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header solid />

      <main className="container mx-auto max-w-3xl px-6 pt-28 pb-16 space-y-16">
        <div className="space-y-4 max-w-[58ch]">
          <h1 className="text-4xl font-bold font-serif text-foreground leading-tight">AI Starter Kit</h1>
          <p className="text-lg text-muted-foreground font-sans leading-relaxed">
            Read the essentials here, then email yourself the printable 12-page PDF with workflows, privacy guidance, and a seven-day practice plan.
          </p>
        </div>

        <section
          id="download"
          className="border-y border-border py-8 space-y-5"
          aria-labelledby="starter-kit-download-heading"
        >
          <div className="space-y-2 max-w-[54ch]">
            <h2 id="starter-kit-download-heading" className="text-2xl font-bold font-serif text-foreground">
              Get the printable PDF
            </h2>
            <p className="text-base text-muted-foreground font-sans leading-relaxed">
              The guide below is free to read on this page. Leave your name and email if you want the PDF download and a copy sent to your inbox.
            </p>
          </div>

          {submitted ? (
            <div className="space-y-4">
              <p className="text-foreground font-medium flex items-center gap-2 font-sans">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" aria-hidden="true" />
                You're all set. Your PDF is ready.
              </p>
              <Button variant="accent" size="lg" asChild>
                <a href={PDF_URL} download="AI_Starter_Kit_The_Silver_Gap.pdf">
                  <Download className="h-4 w-4 mr-2" aria-hidden="true" />
                  Download AI Starter Kit (PDF)
                </a>
              </Button>
              <p role="status" className="text-muted-foreground font-sans">
                {emailSent
                  ? "We've also sent a confirmation with your guide link. Check your inbox and spam folder."
                  : "Your signup is saved, but we couldn't send the email confirmation. Download your guide here, or contact info@thesilvergap.com for help."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4 max-w-xl" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="starter-kit-website">Website</label>
                <input
                  id="starter-kit-website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              <p className="text-sm text-muted-foreground font-sans">
                We'll email your guide link and save your request.{" "}
                <Link to="/privacy" className="underline underline-offset-4">
                  Privacy Policy
                </Link>
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="starter-kit-name" className="text-sm font-medium text-foreground font-sans">
                    Full Name
                  </label>
                  <Input
                    id="starter-kit-name"
                    name="name"
                    type="text"
                    required
                    maxLength={200}
                    placeholder="Jane Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="starter-kit-email" className="text-sm font-medium text-foreground font-sans">
                    Email Address
                  </label>
                  <Input
                    id="starter-kit-email"
                    name="email"
                    type="email"
                    required
                    maxLength={255}
                    placeholder="jane@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>
              {error && (
                <p role="alert" className="text-sm text-destructive font-medium font-sans">
                  {error}
                </p>
              )}
              <Button type="submit" variant="accent" size="lg" disabled={submitting}>
                <Download className="h-4 w-4 mr-2" aria-hidden="true" />
                {submitting ? "Sending…" : "Email me the PDF"}
              </Button>
            </form>
          )}
        </section>

        <section className="space-y-6" aria-labelledby="use-cases-heading">
          <div className="space-y-2 max-w-[54ch]">
            <h2 id="use-cases-heading" className="text-2xl font-bold font-serif text-foreground">
              10 safe first use-cases
            </h2>
            <p className="text-muted-foreground font-sans">
              Low-risk, high-value ways to begin using AI tools today.
            </p>
          </div>
          <ol className="divide-y divide-border border-t border-b border-border">
            {useCases.map((uc, i) => (
              <li key={uc} className="flex items-start gap-4 py-4">
                <span className="shrink-0 w-8 text-accent font-serif font-bold tabular-nums">{i + 1}</span>
                <p className="text-foreground text-base leading-relaxed font-sans">{uc}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="space-y-8" aria-labelledby="privacy-heading">
          <div className="space-y-2 max-w-[54ch]">
            <h2 id="privacy-heading" className="text-2xl font-bold font-serif text-foreground">
              AI privacy quick guide
            </h2>
            <p className="text-muted-foreground font-sans">
              Follow these rules to stay safe when using AI tools.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="text-lg font-bold font-serif text-accent">Do</h3>
              <ul className="space-y-3">
                {privacyDos.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-1" aria-hidden="true" />
                    <p className="text-base text-foreground font-sans leading-relaxed">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-bold font-serif text-foreground">Don't</h3>
              <ul className="space-y-3">
                {privacyDonts.map((d) => (
                  <li key={d} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-destructive" aria-hidden="true" />
                    <p className="text-base text-foreground font-sans leading-relaxed">{d}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="space-y-8" aria-labelledby="prompt-formula-heading">
          <div className="space-y-3 max-w-[54ch]">
            <h2 id="prompt-formula-heading" className="text-2xl font-bold font-serif text-foreground">
              The 3-step prompt formula
            </h2>
            <p className="text-muted-foreground font-sans leading-relaxed">
              Clear context, a specific task, and a requested format usually produce a stronger first draft. Review and verify the result, then refine as needed.
            </p>
            <p className="text-xl font-bold font-serif text-foreground">
              <span className="text-accent">Context</span> + Task + Format = better first drafts
            </p>
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            {promptSteps.map((s, i) => (
              <div key={s.step} className="py-6 space-y-2">
                <p className="text-sm font-semibold text-accent font-sans">
                  Step {i + 1} · {s.step}
                </p>
                <p className="font-medium text-foreground font-sans">{s.description}</p>
                <p className="text-base text-muted-foreground font-sans italic leading-relaxed">{s.example}</p>
              </div>
            ))}
          </div>

          <div className="space-y-3 border-l-4 border-orange bg-warm p-5 md:p-6">
            <h3 className="font-bold font-serif text-foreground">Full example prompt</h3>
            <p className="text-base text-foreground leading-relaxed font-sans">
              <span className="text-accent font-medium">[Context]</span> "I'm a senior HR director at a healthcare company with 200 employees. We're rolling out a new PTO policy."
              <br /><br />
              <span className="font-medium">[Task]</span> "Write an announcement email to all staff explaining the changes and why we're making them."
              <br /><br />
              <span className="font-medium">[Format]</span> "Keep it under 300 words, use a warm but professional tone, include the 3 key changes as bullet points, and end with who to contact for questions."
            </p>
          </div>
        </section>

        <div className="border-t border-border pt-10 space-y-4 max-w-[54ch]">
          <h2 className="text-xl font-bold font-serif text-foreground">Ready to go deeper?</h2>
          <p className="text-muted-foreground font-sans">
            Our workshops give you hands-on practice with your real work — not generic exercises.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="accent" size="lg" asChild>
              <Link to="/#contact">Book a free consultation</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/#services">View services</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AIStarterKit;
