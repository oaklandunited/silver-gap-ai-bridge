const ProblemSection = () => (
  <section className="section-padding bg-warm">
    <div className="container mx-auto max-w-4xl text-center space-y-8">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground">
        The people with the <span className="text-orange">most to gain</span> from AI are the <span className="text-orange">least supported</span> in learning it.
      </h2>
      <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto font-sans">
        Most AI training moves too fast, uses too much jargon, and assumes you grew up with technology.
        But decades of professional judgment, relationships, and domain knowledge are exactly what make AI most powerful — when you know how to use it.
      </p>

      <div className="grid md:grid-cols-3 gap-8 pt-8">
        {[
          { stat: "72%", label: "of professionals 45+ feel anxious about AI at work" },
          { stat: "3×", label: "productivity gains when AI is paired with deep expertise" },
          { stat: "89%", label: "of our graduates use AI daily within 30 days" },
        ].map((item) => (
          <div key={item.label} className="space-y-2">
            <p className="text-4xl font-bold font-serif text-accent">{item.stat}</p>
            <p className="text-sm text-muted-foreground font-sans">{item.label}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
