import { ColorPalette } from "@/components/design-system/color-palette"
import { TypographicScale } from "@/components/design-system/typographic-scale"
import { SpacingTokens } from "@/components/design-system/spacing-tokens"
import { ButtonSpecimens } from "@/components/design-system/button-specimens"

export default function Page() {
  return (
    <main
      className="min-h-screen px-6 py-12 md:px-16 md:py-20 lg:px-24 lg:py-24"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      <div className="mx-auto max-w-4xl">
        {/* Document header */}
        <header className="mb-16 md:mb-24">
          <h1
            className="font-serif text-[36px] md:text-[48px] tracking-tight text-balance"
            style={{ color: "var(--color-text-primary)" }}
          >
            Design System Reference
          </h1>
          <p
            className="mt-4 font-sans text-[16px] leading-relaxed max-w-xl"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Visual token and component reference for telecommunications
            engineering consulting. All values defined here inform subsequent
            page and section builds.
          </p>
        </header>

        {/* Sections */}
        <div className="flex flex-col gap-16 md:gap-24">
          <ColorPalette />
          <div
            className="h-px w-full"
            style={{ backgroundColor: "var(--border)" }}
          />
          <TypographicScale />
          <div
            className="h-px w-full"
            style={{ backgroundColor: "var(--border)" }}
          />
          <SpacingTokens />
          <div
            className="h-px w-full"
            style={{ backgroundColor: "var(--border)" }}
          />
          <ButtonSpecimens />
        </div>

        {/* Footer */}
        <footer className="mt-16 md:mt-24 pt-8 border-t border-[var(--border)]">
          <p
            className="font-sans text-[11px] uppercase tracking-[0.2em]"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Internal Design Document
          </p>
        </footer>
      </div>
    </main>
  )
}
