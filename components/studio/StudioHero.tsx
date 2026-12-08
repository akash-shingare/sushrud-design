
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function StudioHero() {
  return (
    <section className="relative flex min-h-[680px] items-end overflow-hidden bg-[#191a17] pt-32 text-white lg:min-h-[780px]">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#191a17]/90 via-[#191a17]/55 to-[#191a17]/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#191a17]/80 via-transparent to-black/20" />

      <div className="relative mx-auto w-full max-w-[1440px] px-5 pb-24 sm:px-8 sm:pb-28 lg:px-14 xl:px-20">
        <div className="max-w-4xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d9a66d]" />
            <span className="text-[10px] tracking-[0.25em] text-[#e5bd91]">
              SUSHRUD ARCHITECTURE STUDIO
            </span>
          </div>

          <h1 className="max-w-4xl font-serif text-[clamp(48px,8vw,108px)] font-normal leading-[0.98] tracking-[-0.055em]">
            Spaces shaped
            <br />
            by <span className="text-[#d9a66d]">purpose.</span>
            <br />
            Designed for life.
          </h1>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-md text-sm leading-8 text-white/70 sm:text-base">
              We create thoughtful architectural spaces that balance
              timeless design, meaningful experiences and the beauty
              of everyday living.
            </p>
          </div>
        </div>

        {/* Bottom information */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-5 border-t border-white/20 pt-5">
          <span className="text-[9px] tracking-[0.2em] text-white/50">
            ARCHITECTURE · INTERIORS · DESIGN
          </span>

          <div className="flex items-center gap-3 text-[9px] tracking-[0.2em] text-white/60">
            SCROLL TO EXPLORE
            <ArrowDown size={14} className="text-[#d9a66d]" />
          </div>
        </div>
      </div>
    </section>
  );
}
