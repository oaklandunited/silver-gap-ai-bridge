import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import { openCookieSettings } from "@/components/CookieConsentBanner";
import { Button } from "@/components/ui/button";

const Privacy = () => (
  <div className="min-h-screen flex flex-col bg-background">
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex items-center justify-between h-16 px-6">
        <Link to="/" className="font-serif text-xl font-bold tracking-tight text-foreground">
          The Silver <span className="text-accent">Gap</span>
        </Link>
        <Button variant="outline" size="sm" asChild>
          <Link to="/">Back to Home</Link>
        </Button>
      </div>
    </header>

    <main className="flex-1 container mx-auto max-w-3xl px-6 py-12 space-y-10 font-sans text-foreground">
      <div className="space-y-3">
        <h1 className="font-serif text-4xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">
          How The Silver Gap handles your information, site analytics, and advertising measurement.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Visitor Analytics</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          We use Lovable's visitor analytics to understand how people use our site. It uses no cookies, stores nothing
          on your device, doesn't keep IP addresses, and doesn't identify you. Lovable collects this data for us.{" "}
          <a
            href="https://lovable.dev/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline underline-offset-4"
          >
            Lovable's privacy policy
          </a>{" "}
          explains how it handles it.
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          On this site, it records the pages visited, where visitors came from, their country, browser, operating system
          and device type, how long they stay, how fast pages load, errors, and clicks. Detailed data is kept for 90
          days and daily summaries for a year.
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          Where we ask first, we record clicks only after you accept. Elsewhere, we record them until you say no. If
          your browser sends a Global Privacy Control signal, we never record them. Your choice is saved in your browser
          for 6 months after you reject and 12 months after you accept.
        </p>
        <p className="text-base leading-relaxed text-muted-foreground">
          We count basic visit statistics for every visitor, whatever you choose on our cookie banner: pages visited,
          time on page, page speed and errors. This uses no cookies and doesn't identify you.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Strictly Necessary Hosting Cookie</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same
          version of the site. It holds no information about you and expires within 7 days.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Advertising Measurement (Meta Pixel)</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          We use the Meta Pixel to measure visits and actions from our Facebook and Instagram ads. Meta Pixel sets
          cookies and sends page-visit and conversion data to Meta. Where we ask first, we only load the Meta Pixel
          after you accept Advertising in our cookie notice. Elsewhere, it runs until you opt out. If your browser sends
          a Global Privacy Control signal, it stays off. You can change or withdraw your choice at any time in{" "}
          <button
            type="button"
            onClick={openCookieSettings}
            className="text-accent underline underline-offset-4 hover:text-accent/80"
          >
            Cookie settings
          </button>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Student Accounts and Sign-In</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          If you create a student account or sign in (including with email, Google, or Apple), we store your account
          information and workshop progress in our database, and your browser stores session data to keep you signed in.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-bold">Contact Us</h2>
        <p className="text-base leading-relaxed text-muted-foreground">
          If you have questions about this policy or want to request changes to your information, contact us at{" "}
          <a href="mailto:info@thesilvergap.com" className="text-accent underline underline-offset-4">
            info@thesilvergap.com
          </a>{" "}
          or{" "}
          <a href="tel:+15619165554" className="text-accent underline underline-offset-4">
            (561) 916-5554
          </a>
          .
        </p>
      </section>
    </main>

    <Footer />
  </div>
);

export default Privacy;