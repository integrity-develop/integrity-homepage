"use client"

const credentials = [
  { value: "20", suffix: "+", label: "Every lead engineer began in field work before moving to design. No generalists. No recent graduates." },
  { value: "500", suffix: "+", label: "Miles of fiber route designed & delivered" },
  { value: "6", suffix: "", label: "State coverage area across the Southeast" },
  { value: "100", suffix: "%", label: "Projects completed on schedule" },
]

const certifications = [
  "PE Licensed",
  "NECA Certified",
  "BICSI Member",
  "USDA RUS Compliant",
]

export function HeroRight() {
  return (
    <div
      className="flex h-full flex-col justify-end pb-12 opacity-0 lg:pb-16"
      style={{ animation: "fadeUp 0.6s ease-out 750ms forwards" }}
    >
      {/* Section label */}
      <p
        className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground/60"
      >
        Firm at a glance
      </p>

      {/* 2x2 credential grid */}
      <div className="grid grid-cols-2 gap-3">
        {credentials.map((cred) => (
          <div
            key={cred.label}
            className="group rounded-[3px] border border-foreground/[0.07] bg-secondary p-5 transition-all hover:border-primary/[0.18]"
            style={{
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Top border gradient on hover */}
            <div
              className="absolute top-0 left-0 h-[2px] w-full opacity-0 transition-opacity group-hover:opacity-100"
              style={{
                background: "linear-gradient(to right, var(--color-navy), var(--color-steel))",
              }}
            />
            <div className="flex items-baseline gap-0.5">
              <span className="font-serif text-[34px] font-light leading-none text-foreground">
                {cred.value}
              </span>
              {cred.suffix && (
                <span
                  className="font-serif text-[18px] font-light"
                  style={{ color: "var(--color-steel)" }}
                >
                  {cred.suffix}
                </span>
              )}
            </div>
            <p className="mt-2 font-sans text-[11px] leading-relaxed text-muted-foreground">
              {cred.label}
            </p>
          </div>
        ))}
      </div>

      {/* Certification strip */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 border-t border-foreground/[0.08] pt-4">
        {certifications.map((cert, i) => (
          <span key={cert} className="flex items-center gap-3">
            <span className="font-sans text-[11px] font-medium tracking-wide text-muted-foreground">
              {cert}
            </span>
            {i < certifications.length - 1 && (
              <span
                className="block h-1 w-1 rounded-full"
                style={{ backgroundColor: "var(--color-steel)" }}
              />
            )}
          </span>
        ))}
      </div>
    </div>
  )
}
