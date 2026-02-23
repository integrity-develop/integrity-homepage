const services = [
  {
    number: "01",
    title: "OSP Design",
    description:
      "End-to-end OSP design for aerial, underground, and direct-buried plant — NESC-compliant AutoCAD deliverables engineered for permitting and construction.",
  },
  {
    number: "02",
    title: "Network Planning",
    description:
      "Route analysis, capacity planning, and system architecture for fiber and broadband networks — from preliminary feasibility through final design.",
  },
  {
    number: "03",
    title: "Field Services",
    description:
      "Construction staking, as-built documentation, and field verification to bridge the gap between design deliverables and completed plant.",
  },
]

export function Services() {
  return (
    <>
      <div className="h-[1px] w-full bg-foreground/[0.08]" />

      <section id="services" className="bg-background px-6 py-20 lg:px-10 lg:py-[120px]">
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
              Services
            </span>
          </div>

          {/* Heading */}
          <h2 className="mb-16 font-serif text-[clamp(36px,3.5vw,48px)] font-light leading-[1.12] tracking-tight text-foreground">
            What we deliver.
          </h2>

          {/* Service cards */}
          <div className="grid grid-cols-1 gap-px bg-foreground/[0.08] md:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="flex flex-col gap-4 bg-background p-8 lg:p-10"
              >
                <span
                  className="font-sans text-[11px] font-medium tracking-[0.12em]"
                  style={{ color: "var(--color-steel)" }}
                >
                  {service.number} — {service.title}
                </span>
                <p className="font-sans text-[15px] font-light leading-[1.75] text-muted-foreground">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="h-[1px] w-full bg-foreground/[0.08]" />
    </>
  )
}
