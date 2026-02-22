import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroLeft() {
  return (
    <div className="flex h-full flex-col justify-end pb-12 lg:pb-16">
      {/* Eyebrow */}
      <div
        className="mb-6 flex items-center gap-3 opacity-0"
        style={{ animation: "fadeUp 0.6s ease-out 200ms forwards" }}
      >
        <span
          className="block h-[1px] w-8"
          style={{ backgroundColor: "var(--color-steel)" }}
        />
        <span
          className="font-sans text-[10px] font-medium uppercase tracking-[0.16em]"
          style={{ color: "var(--color-steel)" }}
        >
          Telecom Engineering & OSP Design — Middle Tennessee
        </span>
      </div>

      {/* Headline */}
      <h1
        className="mb-6 opacity-0"
        style={{ animation: "fadeUp 0.6s ease-out 350ms forwards" }}
      >
        <span className="block font-serif text-[clamp(40px,5.5vw,72px)] font-light leading-[1.05] tracking-tight text-foreground">
          Infrastructure
        </span>
        <span className="block font-serif text-[clamp(40px,5.5vw,72px)] font-light leading-[1.05] tracking-tight text-foreground">
          built to
        </span>
        <span
          className="block font-serif text-[clamp(40px,5.5vw,72px)] italic font-light leading-[1.05] tracking-tight"
          style={{ color: "var(--color-accent)" }}
        >
          carry the signal.
        </span>
      </h1>

      {/* Subhead */}
      <p
        className="mb-8 max-w-md font-sans text-[15px] font-light leading-[1.75] text-muted-foreground opacity-0"
        style={{ animation: "fadeUp 0.6s ease-out 500ms forwards" }}
      >
        Precision engineering for fiber, broadband, and wireless network
        infrastructure. From concept survey to final splice — we design systems
        that perform for decades.
      </p>

      {/* CTAs */}
      <div
        className="flex flex-wrap items-center gap-5 opacity-0"
        style={{ animation: "fadeUp 0.6s ease-out 650ms forwards" }}
      >
        <Link
          href="#contact"
          className="inline-flex items-center gap-2 rounded-[2px] bg-primary px-5 py-2.5 font-sans text-[13px] font-medium tracking-wide text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Request Consultation
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        <Link
          href="#projects"
          className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          View Case Studies
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}
