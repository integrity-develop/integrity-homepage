import { CarouselEditorial } from "@/components/carousels/carousel-editorial"
import { CarouselStatement } from "@/components/carousels/carousel-statement"
import { CarouselStructured } from "@/components/carousels/carousel-structured"

export default function CarouselPage() {
  return (
    <main
      className="min-h-screen px-6 py-12 md:px-16 md:py-20 lg:px-24 lg:py-24"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <header className="mb-16 md:mb-24">
          <h1
            className="text-[36px] md:text-[48px] tracking-tight text-balance"
            style={{ color: "var(--color-text-primary)" }}
          >
            Testimonial Carousel
          </h1>
          <p
            className="mt-4 font-sans text-[16px] leading-relaxed max-w-xl"
            style={{ color: "var(--color-text-secondary)" }}
          >
            Three layout variations for displaying client testimonials. All
            colors reference design system tokens.
          </p>
        </header>

        {/* Variants */}
        <div className="flex flex-col gap-20 md:gap-28">
          {/* Version 1 */}
          <section>
            <div className="mb-6 flex items-baseline gap-4">
              <h2
                className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Version 1
              </h2>
              <span
                className="font-sans text-[13px]"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Editorial — centered layout, oversized quote mark, dot navigation
              </span>
            </div>
            <div
              className="rounded-[2px] overflow-hidden"
              style={{ border: "1px solid var(--color-border)" }}
            >
              <CarouselEditorial />
            </div>
          </section>

          <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />

          {/* Version 2 */}
          <section>
            <div className="mb-6 flex items-baseline gap-4">
              <h2
                className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Version 2
              </h2>
              <span
                className="font-sans text-[13px]"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Statement — navy field, bold quote, numbered counter
              </span>
            </div>
            <CarouselStatement />
          </section>

          <div className="h-px" style={{ backgroundColor: "var(--color-border)" }} />

          {/* Version 3 */}
          <section>
            <div className="mb-6 flex items-baseline gap-4">
              <h2
                className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]"
                style={{ color: "var(--color-text-secondary)" }}
              >
                Version 3
              </h2>
              <span
                className="font-sans text-[13px]"
                style={{ color: "var(--color-text-tertiary)" }}
              >
                Structured — split author/quote panels, tick navigation
              </span>
            </div>
            <CarouselStructured />
          </section>
        </div>

        {/* Footer */}
        <footer
          className="mt-16 md:mt-24 pt-8"
          style={{ borderTop: "1px solid var(--color-border)" }}
        >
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
