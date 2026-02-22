const spacingScale = [
  { token: "--space-1", value: "4px" },
  { token: "--space-2", value: "8px" },
  { token: "--space-3", value: "16px" },
  { token: "--space-4", value: "24px" },
  { token: "--space-5", value: "32px" },
  { token: "--space-6", value: "48px" },
  { token: "--space-7", value: "64px" },
  { token: "--space-8", value: "96px" },
]

export function SpacingTokens() {
  return (
    <section>
      <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-8">
        Spacing Tokens
      </h2>
      <div className="flex flex-col gap-4">
        {spacingScale.map((space) => (
          <div key={space.token} className="flex items-center gap-4">
            <span className="font-sans text-[13px] text-[var(--color-text-secondary)] min-w-[90px] shrink-0">
              {space.token}
            </span>
            <div
              className="h-5 rounded-[1px]"
              style={{
                width: space.value,
                backgroundColor: "var(--color-navy)",
              }}
            />
            <span className="font-sans text-[13px] font-medium text-[var(--color-text-primary)]">
              {space.value}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
