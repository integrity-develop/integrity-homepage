const testimonials = [
  {
    initials: "J.P.",
    quote:
      "ICS consistently delivers clean, construction-ready drawings on aggressive timelines. Their team understands how field crews actually build — that shows up in every package.",
    attribution: "Special Projects Manager — AT&T",
  },
  {
    initials: "R.M.",
    quote:
      "We've worked with a lot of OSP firms. Integrity is one of the few that can take a vague scope, ask the right questions, and hand back a complete design the first time.",
    attribution: "Director of Engineering — Regional ILEC",
  },
]

export function Testimonials() {
  return (
    <>
      <section id="testimonials" className="bg-background px-6 py-20 lg:px-10 lg:py-[120px]">
        <div className="mx-auto w-full max-w-[1400px]">
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span
              className="block h-[1px] w-8"
              style={{ backgroundColor: "var(--color-steel)" }}
            />
            <span
              className="font-sans text-[11px] font-medium uppercase tracking-[0.16em]"
              style={{ color: "var(--color-steel)" }}
            >
              Client feedback
            </span>
          </div>

          {/* Heading */}
          <h2 className="mb-16 font-serif text-[clamp(36px,3.5vw,48px)] font-light leading-[1.12] tracking-tight text-foreground">
            From the field.
          </h2>

          {/* Testimonial cards */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((t) => (
              <div
                key={t.initials}
                className="flex flex-col gap-6 border border-foreground/[0.07] bg-secondary p-8"
              >
                <p className="font-serif text-[18px] font-light italic leading-[1.7] text-foreground">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-auto flex items-center gap-3 border-t border-foreground/[0.08] pt-5">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full font-sans text-[11px] font-medium"
                    style={{
                      backgroundColor: "var(--color-navy)",
                      color: "#F5F2EE",
                    }}
                  >
                    {t.initials}
                  </span>
                  <span className="font-sans text-[12px] text-muted-foreground">
                    {t.attribution}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-[1px] w-full bg-foreground/[0.08]" />
    </>
  )
}
