const colors = [
  { name: "bg-primary", variable: "--color-bg-primary", hex: "#F5F2EE" },
  { name: "bg-secondary", variable: "--color-bg-secondary", hex: "#EAE6E0" },
  { name: "dark", variable: "--color-dark", hex: "#1A1714" },
  { name: "text-primary", variable: "--color-text-primary", hex: "#0F0E0C" },
  { name: "text-secondary", variable: "--color-text-secondary", hex: "#6B6560" },
  { name: "navy", variable: "--color-navy", hex: "#1E3A5F" },
  { name: "steel", variable: "--color-steel", hex: "#4A6FA5" },
  { name: "accent", variable: "--color-accent", hex: "#5C7A8C" },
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
                  style={{ color: light ? "var(--color-text-primary)" : "#F5F2EE" }}
                >
                  {color.hex}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 pt-3">
                <span className="font-sans text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
                  {color.name}
                </span>
                <span className="font-sans text-[13px]" style={{ color: "var(--color-text-secondary)" }}>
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
