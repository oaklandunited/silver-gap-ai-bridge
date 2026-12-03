import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CheckCircle, Shield, Lightbulb, Download } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { trackMetaLead } from "@/lib/metaPixel";
import Footer from "@/components/Footer";
import { Wordmark } from "@/components/Wordmark";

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
  "DO follow the Golden Rule — only enter information you'd share with an outside party unless your organization approved the tool for it",
  "DO use general templates — ask for frameworks, outlines, and structures without sensitive details",
  "DO anonymize before sharing — change names, companies, and specifics to fictional equivalents",
  "DO check your company's AI policy and account settings first — know what's approved and whether training is turned off",
  "DO review app connector permissions and verify important facts, numbers, and citations before acting on AI output",
];

const privacyDonts = [
  "DON'T paste confidential contracts, financials, or legal documents into unapproved or personal AI accounts",
  "DON'T share employee personal data (SSNs, salaries, performance reviews) outside approved enterprise tools",
  "DON'T input client proprietary information without explicit permission",
  "DON'T assume every AI account has the same privacy rules — personal plans and business plans handle data differently",
  "DON'T share passwords, API keys, or security credentials, or let an AI agent send messages or change files without your review",
];

const promptSteps = [
  {
    step: "Context",
    color: "bg-accent/10 text-accent",
    description: "Tell AI who you are and what situation you're in",
    example: "\"I'm a senior project manager at a mid-size construction company...\"",
  },
  {
    step: "Task",
    color: "bg-primary/10 text-primary",
    description: "Clearly state what you want AI to do",
    example: "\"Write a professional email to my team announcing the new timeline...\"",
  },
  {
    step: "Format",
    color: "bg-secondary text-secondary-foreground",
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
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="font-serif text-xl font-bold tracking-tight text-foreground">
          <Wordmark />
        </Link>
        <Button variant="accent" size="sm" asChild>
          <Link to="/auth">Sign In</Link>
        </Button>
      </div>
    </header>

    <main className="container mx-auto max-w-4xl px-6 py-12 space-y-16">
      <div className="text-center space-y-4">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent font-sans">Free Resource</p>
        <h1 className="text-4xl font-bold font-serif text-foreground">AI Starter Kit</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A 12-page practical guide with 10 safe starting workflows, privacy guidelines, copy-ready prompts, and a seven-day practice plan.
        </p>
      </div>

      {/* Download Signup Form */}
      <Card className="border-accent/30 bg-card">
        <CardHeader>
          <CardTitle className="text-xl font-serif text-foreground">
            Download the Free 12-Page PDF Guide
          </CardTitle>
        </CardHeader>
        <CardContent>
          {submitted ? (
            <div className="space-y-4">
              <p className="text-foreground font-medium flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                You're all set! Your PDF is ready to download.
              </p>
              <Button variant="accent" size="lg" asChild>
                <a href={PDF_URL} download="AI_Starter_Kit_The_Silver_Gap.pdf">
                  <Download className="h-4 w-4 mr-2" />
                  Download AI Starter Kit (PDF)
                </a>
              </Button>
              <p role="status" className="text-muted-foreground">
                {emailSent ? "We’ve also sent a confirmation with your guide link. Check your inbox and spam folder." : "Your signup is saved, but we couldn’t send the email confirmation. Download your guide here, or contact info@thesilvergap.com for help."}
              </p>
            </div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="starter-kit-website">Website</label>
                <input id="starter-kit-website" value={website} onChange={e => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
              </div>
              <p className="text-sm text-muted-foreground">
                Enter your name and email to unlock the printable PDF version of the AI Starter Kit.
              </p>
              <p className="text-sm text-muted-foreground">We’ll email your guide link and save your request. <Link to="/privacy" className="underline">Privacy Policy</Link></p>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="starter-kit-name" className="text-sm font-medium text-foreground">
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
                  <label htmlFor="starter-kit-email" className="text-sm font-medium text-foreground">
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
                <p role="alert" className="text-sm text-destructive font-medium">
                  {error}
                </p>
              )}
              <Button type="submit" variant="accent" size="lg" disabled={submitting}>
                <Download className="h-4 w-4 mr-2" />
                {submitting ? "Unlocking PDF..." : "Get the Free PDF"}
              </Button>
            </form>
          )}
        </CardContent>
      </Card>

      {/* 10 Safe Use Cases */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold font-serif text-foreground flex items-center gap-3">
          <Lightbulb className="h-6 w-6 text-accent" /> 10 Safe First Use-Cases
        </h2>
        <p className="text-muted-foreground">Start here. These are low-risk, high-value ways to begin using AI tools today:</p>
        <div className="space-y-3">
          {useCases.map((uc, i) => (
            <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-card border border-border">
              <span className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/10 text-accent font-bold flex items-center justify-center text-sm">{i + 1}</span>
              <p className="text-foreground text-sm leading-relaxed">{uc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy Guide */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold font-serif text-foreground flex items-center gap-3">
          <Shield className="h-6 w-6 text-accent" /> AI Privacy Quick Guide
        </h2>
        <p className="text-muted-foreground">Your data matters. Follow these rules to stay safe when using AI tools:</p>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="text-lg text-accent">5 Do's ✓</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {privacyDos.map((d, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground">{d}</p>
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="border-destructive/20">
            <CardHeader>
              <CardTitle className="text-lg text-destructive">5 Don'ts ✗</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {privacyDonts.map((d, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Shield className="h-4 w-4 text-destructive flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-foreground">{d}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 3-Step Prompt Formula */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold font-serif text-foreground flex items-center gap-3">
          <Lightbulb className="h-6 w-6 text-accent" /> The 3-Step Prompt Formula
        </h2>
        <p className="text-muted-foreground">
          Clear context, a specific task, and a requested format usually produce a much stronger first draft. Review and verify the result, then refine as needed:
        </p>

        <div className="text-center py-6">
          <p className="text-2xl font-bold font-serif text-foreground">
            <span className="text-accent">Context</span> + <span className="text-primary">Task</span> + <span className="text-muted-foreground">Format</span> = Better First Drafts
          </p>
        </div>

        <div className="space-y-6">
          {promptSteps.map((s) => (
            <Card key={s.step}>
              <CardContent className="p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${s.color}`}>{s.step}</span>
                  <p className="font-medium text-foreground">{s.description}</p>
                </div>
                <div className="bg-muted rounded-lg p-4">
                  <p className="text-sm text-muted-foreground italic">{s.example}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-accent/5 border-accent/20">
          <CardContent className="p-6 space-y-3">
            <h3 className="font-bold font-serif text-foreground">Full Example Prompt:</h3>
            <div className="bg-card rounded-lg p-4 border border-border">
              <p className="text-sm text-foreground leading-relaxed">
                <span className="text-accent font-medium">[Context]</span> "I'm a senior HR director at a healthcare company with 200 employees. We're rolling out a new PTO policy."
                <br /><br />
                <span className="text-primary font-medium">[Task]</span> "Write an announcement email to all staff explaining the changes and why we're making them."
                <br /><br />
                <span className="text-muted-foreground font-medium">[Format]</span> "Keep it under 300 words, use a warm but professional tone, include the 3 key changes as bullet points, and end with who to contact for questions."
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="text-center space-y-4 py-8">
        <h3 className="text-xl font-bold font-serif text-foreground">Ready to go deeper?</h3>
        <p className="text-muted-foreground">Our workshops give you hands-on practice with your real work — not generic exercises.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="accent" size="lg" asChild>
            <Link to="/#contact">Book a Free Consultation</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/#services">View Services</Link>
          </Button>
        </div>
      </div>
    </main>
    <Footer />
  </div>
  );
};

export default AIStarterKit;
