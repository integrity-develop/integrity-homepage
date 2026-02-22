"use client"

import { useState } from "react"
import { testimonials } from "./testimonials-data"

export function CarouselStatement() {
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
      className="w-full px-8 py-10 md:px-12 md:py-12"
      style={{
        backgroundColor: "var(--color-navy)",
        borderRadius: "2px",
      }}
    >
      {/* Top row: quotation mark + counter */}
      <div className="flex items-start justify-between mb-8">
        <svg
          width="44"
          height="32"
          viewBox="0 0 44 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 32V20C0 8.667 6.333 2.333 19 0L21 4C15.333 5.667 12 9.333 11.333 15H19.333V32H0ZM24 32V20C24 8.667 30.333 2.333 43 0L45 4C39.333 5.667 36 9.333 35.333 15H43.333V32H24Z"
            fill="var(--color-steel)"
          />
        </svg>
        <span
          className="font-sans text-[13px] tabular-nums"
          style={{ color: "var(--color-light-steel)" }}
        >
          {String(active + 1).padStart(2, "0")}&thinsp;/&thinsp;{String(count).padStart(2, "0")}
        </span>
      </div>

      {/* Quote */}
      <div
        style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 160ms ease",
        }}
      >
        <blockquote
          className="font-display text-[22px] md:text-[28px] leading-relaxed mb-10"
          style={{ color: "var(--color-bg-primary)" }}
        >
          {t.quote}
        </blockquote>

        {/* Author row */}
        <div
          className="flex items-center gap-4 pt-7"
          style={{ borderTop: "1px solid rgba(107, 158, 212, 0.2)" }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-sans text-[12px] font-medium shrink-0"
            style={{
              backgroundColor: "var(--color-steel)",
              color: "var(--color-bg-primary)",
            }}
          >
            {t.initials}
          </div>
          <div className="flex flex-col min-w-0">
            <span
              className="font-sans text-[14px] font-medium"
              style={{ color: "var(--color-bg-primary)" }}
            >
              {t.author}
            </span>
            <span
              className="font-sans text-[13px] truncate"
              style={{ color: "var(--color-light-steel)" }}
            >
              {t.role}&ensp;&middot;&ensp;{t.company}
            </span>
          </div>

          {/* Navigation pushed right */}
          <div className="ml-auto flex items-center gap-2 shrink-0">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-9 h-9 flex items-center justify-center rounded-full border transition-colors"
              style={{
                borderColor: "rgba(107, 158, 212, 0.3)",
                color: "var(--color-bg-primary)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-9 h-9 flex items-center justify-center rounded-full border transition-colors"
              style={{
                borderColor: "rgba(107, 158, 212, 0.3)",
                color: "var(--color-bg-primary)",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
