const Footer = () => (
  <footer className="bg-foreground px-6 py-12">
    <div className="container mx-auto max-w-5xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <p className="font-serif text-lg font-bold text-primary-foreground">
            The Silver <span className="text-accent">Gap</span>
          </p>
          <p className="text-sm text-primary-foreground/50 font-sans">
            AI training built for experienced professionals.
          </p>
        </div>

        <div className="flex items-center gap-6">
          {["Services", "FAQ", "Contact"].map((label) => (
            <a key={label} href={`#${label.toLowerCase()}`} className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors font-sans">
              {label}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-primary-foreground/10 text-center">
        <p className="text-xs text-primary-foreground/40 font-sans">
          © {new Date().getFullYear()} The Silver Gap. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
