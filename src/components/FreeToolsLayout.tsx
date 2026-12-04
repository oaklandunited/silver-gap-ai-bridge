import { ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { ClipboardCheck, PencilLine } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function FreeToolsLayout({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  const { pathname } = useLocation();
  return <>
    <Header />
    <main>
      <section className="bg-slate-dark text-primary-foreground px-6 pt-28 pb-10">
        <div className="mx-auto max-w-5xl">
          <p className="text-base font-semibold text-primary-foreground/80 mb-3">The Silver Gap · Free tools</p>
          <h1 className="text-4xl md:text-5xl leading-tight mb-4">{title}</h1>
          <p className="text-lg max-w-2xl text-primary-foreground/85">{description}</p>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-6 py-8 md:py-12">
        <nav aria-label="Free tools" className="flex flex-wrap gap-3 mb-10 border-b border-border pb-6">
          {[{ path: "/ai-skills-check", label: "AI Skills Check", Icon: ClipboardCheck }, { path: "/prompt-builder", label: "Prompt Builder", Icon: PencilLine }].map(({ path, label, Icon }) =>
            <Button key={path} variant={pathname === path ? "default" : "outline"} asChild className="h-auto min-h-12 text-base whitespace-normal"><Link to={path} aria-current={pathname === path ? "page" : undefined}><Icon aria-hidden="true" />{label}</Link></Button>)}
        </nav>
        {children}
      </div>
    </main>
    <Footer />
  </>;
}