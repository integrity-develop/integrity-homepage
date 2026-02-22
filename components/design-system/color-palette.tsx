const colors = [
  { name: "Parchment", label: "Primary Surface", variable: "--color-bg-primary", hex: "#F5F0E8" },
  { name: "Warm Gray", label: "Secondary Surface", variable: "--color-bg-secondary", hex: "#E8E2D6" },
  { name: "Border", label: "Dividers & Rules", variable: "--color-border", hex: "#CFC8B8" },
  { name: "Dark", label: "Deep Accent", variable: "--color-dark", hex: "#2C3E50" },
  { name: "Steel", label: "Brand Blue", variable: "--color-steel", hex: "#4A7CB5" },
  { name: "Light Steel", label: "Hover / Links", variable: "--color-light-steel", hex: "#6B9ED4" },
  { name: "Ink", label: "Primary Text", variable: "--color-text-primary", hex: "#1C2130" },
  { name: "Slate", label: "Secondary Text", variable: "--color-text-secondary", hex: "#5A6475" },
  { name: "Mist", label: "Tertiary Text", variable: "--color-text-tertiary", hex: "#8A96A8" },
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
