"use client"

import { useState } from "react"

function PrimaryButton({
  children,
  forceHover = false,
}: {
  children: React.ReactNode
  forceHover?: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const isHover = forceHover || hovered

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="font-sans text-sm font-medium px-6 py-3 transition-colors min-h-[44px]"
      style={{
        backgroundColor: isHover ? "#152C4A" : "var(--color-navy)",
        color: "#F5F2EE",
        borderRadius: "2px",
      }}
    >
      {children}
    </button>
  )
}

function SecondaryButton({
  children,
  forceHover = false,
}: {
  children: React.ReactNode
  forceHover?: boolean
}) {
  const [hovered, setHovered] = useState(false)
  const isHover = forceHover || hovered

  return (
    <button
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="font-sans text-sm font-medium px-6 py-3 transition-colors min-h-[44px]"
      style={{
        backgroundColor: isHover ? "rgba(30, 58, 95, 0.08)" : "transparent",
        color: "var(--color-navy)",
        border: "1px solid var(--color-navy)",
        borderRadius: "2px",
      }}
    >
      {children}
    </button>
  )
}

export function ButtonSpecimens() {
  return (
    <section>
      <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--color-text-secondary)] mb-8">
        Button Components
      </h2>
      <div className="flex flex-col gap-10">
        {/* Primary */}
        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-[13px] font-medium text-[var(--color-text-primary)]">
            Primary
          </h3>
          <p className="font-sans text-[13px] text-[var(--color-text-secondary)]">
            {"Background --color-navy, text white, DM Sans medium, 2px radius"}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-col items-start gap-2">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                Default
              </span>
              <PrimaryButton>Request Consultation</PrimaryButton>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                Hover
              </span>
              <PrimaryButton forceHover>Request Consultation</PrimaryButton>
            </div>
          </div>
        </div>

        {/* Secondary */}
        <div className="flex flex-col gap-4">
          <h3 className="font-sans text-[13px] font-medium text-[var(--color-text-primary)]">
            Secondary
          </h3>
          <p className="font-sans text-[13px] text-[var(--color-text-secondary)]">
            {"Transparent background, --color-navy border and text, 2px radius"}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-col items-start gap-2">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                Default
              </span>
              <SecondaryButton>View Case Studies</SecondaryButton>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[var(--color-text-secondary)]">
                Hover
              </span>
              <SecondaryButton forceHover>View Case Studies</SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
