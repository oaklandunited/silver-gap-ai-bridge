import { Mail, Phone } from "lucide-react";
import { useSiteContent } from "@/hooks/useSiteContent";
import { useBranding } from "@/lib/branding";

const defaults = {
  tagline: "About Your Instructor",
  headline: "Who teaches The Silver Gap",
  name: "[Your name]",
  role: "[Your title — for example, Founder & Lead Instructor]",
  background:
    "[Add 1–2 sentences about your professional background: the field you worked in, how many years, and the kind of work you did.]",
  story:
    "[Add 2–3 sentences about why you started The Silver Gap: what you kept seeing people struggle with, and what you wanted to do differently.]",
  credentials: [
    "[Add a credential, certification, or past role]",
    "[Add another, or delete this line]",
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

const isPlaceholder = (value: unknown, fallback: string) => {
  const v = typeof value === "string" ? value.trim() : "";
  return !v || v === fallback.trim();
};

const PlaceholderBox = ({
  placeholder,
  className = "",
  children,
}: {
  placeholder: boolean;
  className?: string;
  children: React.ReactNode;
}) =>
  placeholder ? (
    <div
      className={`rounded-md border border-dashed border-primary-foreground/25 bg-primary-foreground/[0.05] p-4 ${className}`}
    >
      {children}
    </div>
  ) : (
    <div className={className}>{children}</div>
  );

const AboutSection = () => {
  const c = useSiteContent("about", defaults);
  const { email, phone, phoneHref } = useBranding();

  const expectations =
    Array.isArray(c.expectations) && c.expectations.length
      ? c.expectations
      : defaults.expectations;
  const credentials = Array.isArray(c.credentials) ? c.credentials : defaults.credentials;

  const name = resolve(c.name, defaults.name);
  const role = resolve(c.role, defaults.role);
  const background = resolve(c.background, defaults.background);
  const story = resolve(c.story, defaults.story);

  const phName = isPlaceholder(c.name, defaults.name);
  const phRole = isPlaceholder(c.role, defaults.role);
  const phBackground = isPlaceholder(c.background, defaults.background);
  const phStory = isPlaceholder(c.story, defaults.story);
  const phCredential = (value: unknown, i: number) =>
    isPlaceholder(value, defaults.credentials[i] ?? "[Add a credential, certification, or past role]");

  const needsDetails =
    phName ||
    phRole ||
    phBackground ||
    phStory ||
    credentials.some((value: unknown, i: number) => phCredential(value, i));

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

        {needsDetails && (
          <p className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-dashed border-primary-foreground/30 bg-primary-foreground/[0.05] px-4 py-3 text-sm font-sans text-primary-foreground/75">
            <span className="font-semibold uppercase tracking-wider text-accent">
              Placeholder
            </span>
            This text is not your story yet. Fill it in under Admin → Site Content →
            About the Instructor.
          </p>
        )}

        <div className="mt-10 grid lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 space-y-6">
            <PlaceholderBox placeholder={phName || phRole}>
              <p className="font-serif text-2xl font-bold text-primary-foreground leading-snug">
                {name}
              </p>
              <p className="mt-1 text-sm font-sans font-semibold uppercase tracking-wider text-accent">
                {role}
              </p>
            </PlaceholderBox>

            <PlaceholderBox placeholder={phBackground}>
              <p className="text-base text-primary-foreground/80 font-sans leading-relaxed max-w-[60ch]">
                {background}
              </p>
            </PlaceholderBox>

            <PlaceholderBox placeholder={phStory}>
              <p className="text-base text-primary-foreground/80 font-sans leading-relaxed max-w-[60ch]">
                {story}
              </p>
            </PlaceholderBox>

            <div className="space-y-3 pt-2">
              <p className="text-xs font-sans font-semibold uppercase tracking-wider text-primary-foreground/55">
                Background &amp; credentials
              </p>
              <ul className="space-y-2">
                {credentials.map((value: unknown, i: number) => {
                  const text = resolve(value, defaults.credentials[i] ?? "[Add a credential, certification, or past role]");
                  return (
                    <li key={`${text}-${i}`} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span
                        className={`text-base font-sans leading-relaxed max-w-[50ch] ${
                          phCredential(value, i)
                            ? "text-primary-foreground/55 italic"
                            : "text-primary-foreground/80"
                        }`}
                      >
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
