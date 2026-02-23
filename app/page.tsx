import { Navbar } from "@/components/hero/navbar"
import { HeroLeft } from "@/components/hero/hero-left"
import { HeroRight } from "@/components/hero/hero-right"
import { MetadataBar } from "@/components/hero/metadata-bar"
import { Differentiator } from "@/components/differentiator"
import { Services } from "@/components/sections/services"
import { Footprint } from "@/components/sections/footprint"
import { Testimonials } from "@/components/sections/testimonials"
import { Contact } from "@/components/sections/contact"

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero grid */}
      <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col px-6 pt-16 lg:flex-row lg:px-10">
        {/* Left column */}
        <div className="flex-1 pt-12 lg:pr-12">
          <HeroLeft />
        </div>

        {/* Vertical divider */}
        <div className="hidden w-[1px] bg-foreground/10 lg:block" />

        {/* Right column */}
        <div className="flex-1 lg:pl-12">
          <HeroRight />
        </div>
      </div>

      {/* Bottom metadata bar */}
      <MetadataBar />

      {/* Differentiator */}
      <Differentiator />

      {/* Services */}
      <Services />

      {/* Footprint */}
      <Footprint />

      {/* Testimonials */}
      <Testimonials />

      {/* Contact */}
      <Contact />
    </main>
  )
}
