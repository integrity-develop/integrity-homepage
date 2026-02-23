export function Differentiator() {
  return (
    <>
      {/* Top divider */}
      <div className="h-[1px] w-full bg-foreground/[0.08]" />

      <section className="bg-background px-6 py-20 lg:px-10 lg:py-[120px]">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left column — photography placeholder */}
          <div className="w-full lg:w-[45%] lg:flex-shrink-0">
            <div
              className="relative aspect-[3/2] w-full overflow-hidden bg-secondary lg:aspect-[4/5]"
              style={{ border: "1px solid rgba(26, 23, 20, 0.08)" }}
            >
              <img
                src="/images/fiber-trench.jpg"
                alt="Fiber optic conduit being laid in an underground utility trench"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right column — text content */}
          <div className="flex flex-1 flex-col justify-center">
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
                Why ICS
              </span>
            </div>

            {/* Headline */}
            <h2 className="mb-8 font-serif text-[clamp(36px,3.5vw,48px)] font-light leading-[1.12] tracking-tight text-foreground">
              <span className="block">Senior Engineers. No Layers</span>
              <span className="block">Between Them and Your Project.</span>
            </h2>

            {/* Body paragraphs */}
            <div className="flex flex-col gap-5">
              <p className="max-w-[540px] font-sans text-[15px] font-light leading-[1.8] text-muted-foreground">
                Most firms deliver a design. We deliver a design that works
                inside your construction workflow, your billing system, and your
                audit process from day one. That means fewer change orders, less
                back-and-forth, and drawings your crews can actually build from.
              </p>
              <p className="max-w-[540px] font-sans text-[15px] font-light leading-[1.8] text-muted-foreground">
                {"Our engineering pipeline is built on a custom AutoCAD toolset with direct API integrations into modern platforms \u2014 meaning we can adapt our output format, data structure, and delivery cadence to match your operational requirements precisely, not approximately."}
              </p>
              <p className="max-w-[540px] font-sans text-[15px] font-light leading-[1.8] text-muted-foreground">
                {"We are a small firm by design. No account managers, no layers of sign-off. The engineer who scopes your project is the engineer who delivers it \u2014 with decades of OSP-specific experience behind every decision."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom divider */}
      <div className="h-[1px] w-full bg-foreground/[0.08]" />
    </>
  )
}
