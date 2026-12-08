
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function StudioCTA() {
  return (
    <section className="relative overflow-hidden bg-[#191a17] px-5 py-24 text-white sm:px-8 sm:py-32 lg:px-14 xl:px-20">
      <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#d9a66d]/10 blur-[120px]" />

      <div className="relative mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <span className="text-[10px] tracking-[0.25em] text-[#d9a66d]">
            HAVE A PROJECT IN MIND?
          </span>

          <h2 className="mt-6 font-serif text-[clamp(42px,7vw,82px)] leading-[1.02] tracking-[-0.045em]">
            Let's create
            <br />
            something <span className="text-[#d9a66d]">meaningful.</span>
          </h2>

          <p className="mt-7 max-w-md text-sm leading-8 text-white/55">
            Tell us about your vision. We'd love to explore how
            thoughtful design can bring your ideas to life.
          </p>
        </div>

        <Link
          href="/contact"
          className="group inline-flex shrink-0 items-center gap-5 rounded-full bg-[#d9a66d] px-7 py-5 text-xs font-semibold text-[#191a17] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e7bd91]"
        >
          START A CONVERSATION

          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#191a17] text-[#d9a66d] transition-transform group-hover:rotate-45">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>

      <div className="relative mx-auto mt-20 max-w-[1280px] border-t border-white/15 pt-5">
        <p className="text-[9px] tracking-[0.2em] text-white/40">
          SUSHRUD ARCHITECTURE STUDIO · DESIGNING WITH PURPOSE
        </p>
      </div>
    </section>
  );
}
