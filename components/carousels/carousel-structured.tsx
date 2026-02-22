"use client"

import { useState } from "react"
import { testimonials } from "./testimonials-data"

export function CarouselStructured() {
  const [active, setActive] = useState(0)
  const [visible, setVisible] = useState(true)
  const count = testimonials.length

  const navigate = (index: number) => {
    setVisible(false)
    setTimeout(() => {
      setActive(index)
      setVisible(true)
    }, 160)
  }

  const prev = () => navigate((active - 1 + count) % count)
  const next = () => navigate((active + 1) % count)

  const t = testimonials[active]

  return (
    <div
      className="w-full overflow-hidden"
      style={{
        border: "1px solid var(--color-border)",
        borderRadius: "2px",
      }}
    >
      <div className="flex flex-col md:flex-row">
        {/* Left panel — author identity */}
        <div
          className="flex flex-col justify-between p-8 md:p-10 md:w-60 shrink-0"
          style={{
            backgroundColor: "var(--color-bg-primary)",
            borderBottom: "1px solid var(--color-border)",
          }}
        >
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 160ms ease",
            }}
          >
            {/* Steel accent bar */}
            <div
              className="w-7 mb-7"
              style={{
                height: "3px",
                backgroundColor: "var(--color-steel)",
              }}
            />

            {/* Avatar */}
            <div
              className="w-11 h-11 rounded-full flex items-center justify-center font-sans text-[13px] font-medium mb-5"
              style={{
                backgroundColor: "var(--color-bg-secondary)",
                border: "1px solid var(--color-border)",
                color: "var(--color-text-primary)",
              }}
            >
              {t.initials}
            </div>

            {/* Author info */}
            <div className="flex flex-col gap-1">
              <span
                className="font-sans text-[14px] font-medium"
                style={{ color: "var(--color-text-primary)" }}
              >
                {t.author}
              </span>
              <span
                className="font-sans text-[13px]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                {t.role}
              </span>
              <span
                className="font-sans text-[11px] uppercase tracking-[0.15em] mt-1"
                style={{ color: "var(--color-steel)" }}
              >
                {t.company}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 mt-10 md:mt-0 md:pt-10">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="font-sans text-[11px] uppercase tracking-[0.12em] transition-colors"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              ← Prev
            </button>
            <span style={{ color: "var(--color-border)" }}>|</span>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="font-sans text-[11px] uppercase tracking-[0.12em] transition-colors"
              style={{ color: "var(--color-text-tertiary)" }}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Right panel — quote */}
        <div
          className="flex-1 flex flex-col justify-between p-8 md:px-12 md:py-10"
          style={{ backgroundColor: "var(--color-bg-secondary)" }}
        >
          <div
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 160ms ease",
            }}
          >
            <blockquote
              className="font-display text-[20px] md:text-[24px] leading-relaxed"
              style={{ color: "var(--color-text-primary)" }}
            >
              &ldquo;{t.quote}&rdquo;
            </blockquote>
          </div>

          {/* Tick indicators */}
          <div className="flex items-center gap-1.5 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => navigate(i)}
                aria-label={`Testimonial ${i + 1}`}
                className="rounded-[1px] transition-all duration-300"
                style={{
                  height: "3px",
                  width: i === active ? "28px" : "12px",
                  backgroundColor:
                    i === active ? "var(--color-dark)" : "var(--color-border)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
