import Link from "next/link"

function SignalArcLogo() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="3" fill="var(--color-primary-foreground)" />
      <path
        d="M10 22C7.5 19.5 7.5 12.5 10 10"
        stroke="var(--color-primary-foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M22 10C24.5 12.5 24.5 19.5 22 22"
        stroke="var(--color-primary-foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M6 26C1.5 21.5 1.5 10.5 6 6"
        stroke="var(--color-primary-foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M26 6C30.5 10.5 30.5 21.5 26 26"
        stroke="var(--color-primary-foreground)"
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

const navLinks = ["Services", "Projects", "About", "Coverage"]

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-3 lg:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <SignalArcLogo />
          <div className="flex flex-col leading-none">
            <span className="font-sans text-[13px] font-bold uppercase tracking-[0.08em] text-primary-foreground">
              Integrity Consulting
            </span>
            <span className="font-sans text-[11px] font-light uppercase tracking-[0.12em] text-primary-foreground/70">
              Solutions
            </span>
          </div>
        </Link>

        {/* Center nav links — hidden on mobile */}
        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link}>
              <Link
                href={`#${link.toLowerCase()}`}
                className="font-sans text-[13px] font-medium tracking-wide text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href="#contact"
          className="rounded-[2px] border border-primary-foreground/20 bg-primary-foreground px-4 py-2 font-sans text-[12px] font-medium tracking-wide text-primary transition-colors hover:bg-primary-foreground/90"
        >
          Request Consultation
        </Link>
      </div>
    </nav>
  )
}
