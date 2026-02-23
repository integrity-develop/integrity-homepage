export function Footprint() {
  return (
    <>
      <section id="footprint" className="bg-secondary px-6 py-20 lg:px-10 lg:py-[120px]">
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
              Footprint
            </span>
          </div>

          {/* Heading */}
          <h2 className="mb-8 font-serif text-[clamp(36px,3.5vw,48px)] font-light leading-[1.12] tracking-tight text-foreground">
            Where we work.
          </h2>

          {/* Body */}
          <p className="max-w-[640px] font-sans text-[15px] font-light leading-[1.8] text-muted-foreground">
            Headquartered in Middle Tennessee, Integrity has delivered OSP
            engineering, network planning, and field services for national
            carriers, regional telcos, rural electric cooperatives, and
            municipal utilities — from the Southeast to the Midwest and beyond.
          </p>
        </div>
      </section>

      <div className="h-[1px] w-full bg-foreground/[0.08]" />
    </>
  )
}
