const levels = [
  {
    label: "H1",
    spec: "Spectral, 72px, tracking tight",
    sample: "Precision Engineering Solutions",
    className: "font-serif text-[72px] leading-none tracking-tight",
  },
  {
    label: "H2",
    spec: "Spectral, 48px, tracking tight",
    sample: "Network Infrastructure Design",
    className: "font-serif text-[48px] leading-tight tracking-tight",
  },
  {
    label: "H3",
    spec: "Spectral, 36px, normal tracking",
    sample: "RF Propagation Analysis",
    className: "font-serif text-[36px] leading-snug tracking-normal",
  },
  {
    label: "H4",
    spec: "Spectral, 24px, normal tracking",
    sample: "Fiber Optic Path Assessment",
    className: "font-serif text-[24px] leading-snug tracking-normal",
  },
  {
    label: "Body",
    spec: "DM Sans, 16px, leading relaxed",
    sample:
      "Our team brings over two decades of experience in telecommunications infrastructure planning, from initial site surveys through final commissioning and regulatory compliance.",
    className: "font-sans text-[16px] leading-relaxed",
  },
  {
    label: "Caption",
    spec: "DM Sans, 13px, leading normal",
    sample: "Figure 3.2 — Signal attenuation over distance at 28 GHz",
    className: "font-sans text-[13px] leading-normal",
  },
  {
    label: "Label",
    spec: "DM Sans, 11px, uppercase, tracking widest",
    sample: "Project Status",
    className: "font-sans text-[11px] uppercase tracking-[0.2em] font-medium",
  },
]

export function TypographicScale() {
  return (
    <section>
      <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-8">
        Typographic Scale
      </h2>
      <div className="flex flex-col gap-10">
        {levels.map((level) => (
          <div key={level.label} className="flex flex-col gap-2">
            <div className="flex items-baseline gap-4">
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-text-secondary)] min-w-[60px]">
                {level.label}
              </span>
              <span className="font-sans text-[13px] text-[var(--color-text-secondary)]">
                {level.spec}
              </span>
            </div>
            <p className={level.className} style={{ color: "var(--color-text-primary)" }}>
              {level.sample}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
