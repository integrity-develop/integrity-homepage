const colors = [
  { name: "Parchment", label: "Primary Surface", variable: "--sys2-parchment", hex: "#F5F0E8" },
  { name: "Warm Gray", label: "Secondary Surface", variable: "--sys2-warm-gray", hex: "#E8E2D6" },
  { name: "Border", label: "Dividers & Rules", variable: "--sys2-border", hex: "#CFC8B8" },
  { name: "Mahogany", label: "Deep Accent", variable: "--sys2-mahogany", hex: "#2C3E50" },
  { name: "Steel", label: "Brand Blue", variable: "--sys2-steel", hex: "#4A7CB5" },
  { name: "Steel Light", label: "Hover / Links", variable: "--sys2-steel-light", hex: "#6B9ED4" },
  { name: "Ink", label: "Primary Text", variable: "--sys2-ink", hex: "#1C2130" },
  { name: "Slate", label: "Secondary Text", variable: "--sys2-slate", hex: "#5A6475" },
  { name: "Mist", label: "Tertiary Text", variable: "--sys2-mist", hex: "#8A96A8" },
]

function isLightColor(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return (r * 299 + g * 587 + b * 114) / 1000 > 160
}

export function ColorPalette() {
  return (
    <section>
      <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-8">
        Color Palette
      </h2>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {colors.map((color) => {
          const light = isLightColor(color.hex)
          return (
            <div key={color.variable} className="flex flex-col">
              <div
                className="flex aspect-[4/3] items-end p-4"
                style={{
                  backgroundColor: color.hex,
                  border: light ? "1px solid var(--color-border)" : "none",
                }}
              >
                <span
                  className="font-sans text-[13px] font-medium"
                  style={{ color: light ? "var(--color-text-primary)" : "#F5F0E8" }}
                >
                  {color.hex}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 pt-3">
                <span className="font-sans text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
                  {color.name}
                </span>
                <span className="font-sans text-[13px]" style={{ color: "var(--color-text-secondary)" }}>
                  {color.label}
                </span>
                <span className="font-sans text-[13px]" style={{ color: "var(--color-text-tertiary)" }}>
                  {color.variable}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
