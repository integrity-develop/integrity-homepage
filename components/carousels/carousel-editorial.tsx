"use client"

import { useEffect, useState } from "react"
import { testimonials } from "./testimonials-data"

export function CarouselEditorial() {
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
      className="w-full py-14"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      <div className="relative max-w-2xl mx-auto text-center px-4">
        {/* Decorative opening quote */}
        <div
          className="font-display select-none leading-none"
          style={{
            fontSize: "140px",
            color: "var(--color-border)",
            marginBottom: "-56px",
            lineHeight: 1,
          }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        {/* Quote */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transition: "opacity 160ms ease",
          }}
        >
          <blockquote
            className="font-display italic text-[22px] md:text-[26px] leading-relaxed"
            style={{ color: "var(--color-text-primary)" }}
          >
            {t.quote}
          </blockquote>

          {/* Rule */}
          <div
            className="w-10 h-px mx-auto my-8"
            style={{ backgroundColor: "var(--color-steel)" }}
          />

          {/* Author */}
          <div className="flex flex-col items-center gap-2">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-sans text-[12px] font-medium mb-1"
              style={{
                backgroundColor: "var(--color-navy)",
                color: "var(--color-bg-primary)",
              }}
            >
              {t.initials}
            </div>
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
              {t.role}&ensp;&mdash;&ensp;{t.company}
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            aria-label="Previous testimonial"
            className="w-9 h-9 flex items-center justify-center rounded-full border transition-colors hover:border-[var(--color-steel)] hover:text-[var(--color-steel)]"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text-tertiary)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8l4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => navigate(i)}
                aria-label={`Testimonial ${i + 1}`}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? "24px" : "8px",
                  height: "8px",
                  backgroundColor:
                    i === active ? "var(--color-steel)" : "var(--color-border)",
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Next testimonial"
            className="w-9 h-9 flex items-center justify-center rounded-full border transition-colors hover:border-[var(--color-steel)] hover:text-[var(--color-steel)]"
            style={{
              borderColor: "var(--color-border)",
              color: "var(--color-text-tertiary)",
            }}
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
