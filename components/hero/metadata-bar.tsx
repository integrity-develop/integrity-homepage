import { MapPin } from "lucide-react"

const servingTags = ["Carriers", "ISPs", "Utilities", "Energy"]

export function MetadataBar() {
  return (
    <div
      className="w-full overflow-hidden opacity-0"
      style={{
        backgroundColor: "var(--color-navy)",
        animation: "fadeUp 0.6s ease-out 1050ms forwards",
      }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-center px-6 py-3 lg:px-10">
        <div className="flex min-w-0 flex-wrap items-center justify-center gap-3">
          <span className="shrink-0 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-white/50">
            Serving
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {servingTags.map((tag) => (
              <span
                key={tag}
                className="rounded-[2px] px-2.5 py-1 font-sans text-[11px] text-white/90"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.12)" }}
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="hidden h-4 w-[1px] bg-white/20 sm:block" />
          <span className="flex shrink-0 items-center gap-1.5 text-white/70">
            <MapPin className="h-3 w-3" />
            <span className="font-sans text-[12px]">Murfreesboro, TN</span>
          </span>
          <span className="hidden h-4 w-[1px] bg-white/20 sm:block" />
          <div className="hidden items-center gap-3 sm:flex">
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-white/40">
              Explore
            </span>
            <div className="relative h-[1px] w-8 overflow-hidden bg-white/10">
              <div
                className="absolute top-0 left-0 h-full w-full"
                style={{
                  background: "linear-gradient(to right, transparent, rgba(255,255,255,0.7), transparent)",
                  animation: "explorePulse 2.2s ease-in-out infinite",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
