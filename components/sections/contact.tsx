export function Contact() {
  return (
    <>
      <section id="contact" className="bg-background px-6 py-20 lg:px-10 lg:py-[120px]">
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
              Contact
            </span>
          </div>

          {/* Heading */}
          <h2 className="mb-6 font-serif text-[clamp(36px,3.5vw,48px)] font-light leading-[1.12] tracking-tight text-foreground">
            Start a conversation.
          </h2>

          {/* Intro copy */}
          <p className="mb-10 max-w-[540px] font-sans text-[15px] font-light leading-[1.8] text-muted-foreground">
            You&rsquo;ll hear back directly from the engineers who would handle
            your project — not a sales team. No request queue, no approval
            chains. Just a straightforward conversation about your requirements.
          </p>

          {/* CTA */}
          <a
            href="mailto:info@integrityconsultingsolutions.com"
            className="inline-flex items-center gap-2 rounded-[2px] bg-primary px-5 py-2.5 font-sans text-[13px] font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Get in touch
          </a>
        </div>
      </section>
    </>
  )
}
