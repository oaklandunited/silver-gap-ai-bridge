import { Mail, Phone } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useBranding } from "@/lib/branding";

const defaults = {
  tagline: "About Your Instructor",
  headline: "Who teaches The Silver Gap",
  name: "Gregg Maynard",
  role: "Founder & Lead Instructor, The Silver Gap · Lead Consultant, AI Expert Tech",
  background:
    "With nearly 30 years of experience spanning Silicon Valley technology and legal-industry consulting, Gregg helps organizations solve practical challenges where technology, data, and legal risk meet. Based in Palm Beach County, he works with small and midsize firms to adopt modern tools without disrupting how their teams already work.",
  story:
    "Working with law firms and experienced professionals made one thing clear: most people aren’t reluctant to use AI—they’re cautious about privacy, tired of hype, and short on time. The Silver Gap was built to offer the opposite: calm, hands-on training in plain English that puts confidentiality and real-world judgment first.",
  credentials: [
    "Nearly 30 years in technology and consulting, from Silicon Valley to Palm Beach County",
    "Lead Consultant at AI Expert Tech, advising law firms on practical, privacy-aware technology adoption",
    "Focus on the intersection of AI, data governance, and legal risk",
  ],
  expectations: [
    {
      title: "Live sessions, small groups",
      description:
        "Sessions run live with a small number of people, so there is time to ask questions and work at your own pace.",
    },
    {
      title: "Privacy first",
      description:
        "We start with what is safe to share, what should never be shared, and how to follow your organization’s AI policy.",
    },
    {
      title: "Your real work",
      description:
        "You practise on tasks you already do, using the AI tools your organization approves.",
    },
    {
      title: "Verify before you rely on it",
      description:
        "Every session covers checking facts, sources, and sensitive details before anything is used or shared.",
    },
  ],
};

const resolve = (value: unknown, fallback: string) => {
  const v = typeof value === "string" ? value.trim() : "";
  return v || fallback;
};

const AboutSection = () => {
  const c = useSiteContent("about", defaults);
  const { email, phone, phoneHref } = useBranding();

  const expectations =
    Array.isArray(c.expectations) && c.expectations.length
      ? c.expectations
      : defaults.expectations;
  const credentials =
    Array.isArray(c.credentials) && c.credentials.length
      ? c.credentials
      : defaults.credentials;

  const name = resolve(c.name, defaults.name);
  const role = resolve(c.role, defaults.role);
  const background = resolve(c.background, defaults.background);
  const story = resolve(c.story, defaults.story);

  return (
    <section id="about" className="section-padding bg-slate-dark">
      <div className="container mx-auto max-w-5xl">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent font-sans">
            {c.tagline}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground max-w-[24ch] leading-tight font-serif">
            {c.headline}
          </h2>
        </div>

        <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-serif text-2xl font-bold text-primary-foreground leading-snug">
                {name}
              </p>
              <p className="mt-1 text-sm font-sans font-semibold uppercase tracking-wider text-accent">
                {role}
              </p>
            </div>

            <p className="text-base text-primary-foreground/80 font-sans leading-relaxed max-w-[60ch]">
              {background}
            </p>

            <p className="text-base text-primary-foreground/80 font-sans leading-relaxed max-w-[60ch]">
              {story}
            </p>

            <div className="space-y-3 pt-2">
              <p className="text-xs font-sans font-semibold uppercase tracking-wider text-primary-foreground/55">
                Background &amp; credentials
              </p>
              <ul className="space-y-2">
                {credentials.map((value: unknown, i: number) => {
                  const text = resolve(value, defaults.credentials[i] ?? "");
                  if (!text) return null;
                  return (
                    <li key={`${text}-${i}`} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span className="text-base font-sans leading-relaxed max-w-[50ch] text-primary-foreground/80">
                        {text}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-sans font-semibold uppercase tracking-wider text-primary-foreground/55">
              What you can expect
            </p>
            <ul className="mt-4 divide-y divide-primary-foreground/15 border-t border-primary-foreground/15">
              {expectations.map((item: any) => (
                <li key={item.title} className="py-5 space-y-1.5">
                  <h3 className="text-base font-bold font-serif text-primary-foreground">
                    {item.title}
                  </h3>
                  <p className="text-base text-primary-foreground/70 font-sans leading-relaxed max-w-[45ch]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-primary-foreground/15 pt-5 text-sm font-sans">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground underline-offset-4 hover:underline"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                {email}
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground underline-offset-4 hover:underline"
              >
                <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                {phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
