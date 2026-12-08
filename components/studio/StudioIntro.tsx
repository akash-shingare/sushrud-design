
import { ArrowUpRight } from "lucide-react";

export default function StudioIntro() {
  return (
    <section
      id="studio-intro"
      className="bg-[#f5f2ec] px-5 py-20 sm:px-8 sm:py-28 lg:px-14 lg:py-36 xl:px-20"
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Images */}
        <div className="relative">
          <div
            role="img"
            aria-label="Modern architectural residence with natural light"
            className="aspect-[4/5] w-[85%] bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85')",
            }}
          />

          <div
            role="img"
            aria-label="Minimal architectural interior"
            className="absolute -bottom-10 right-0 aspect-square w-[48%] border-[8px] border-[#f5f2ec] bg-cover bg-center sm:-bottom-14"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85')",
            }}
          />

          <span className="absolute left-0 top-5 -translate-x-1/2 -rotate-90 text-[9px] tracking-[0.25em] text-[#9a8064]">
            EST. WITH PURPOSE
          </span>

          <div className="absolute -right-2 top-5 hidden h-20 w-20 items-center justify-center rounded-full border border-[#d9a66d] text-center text-[9px] leading-4 tracking-widest text-[#9a8064] sm:flex">
            DESIGN
            <br />
            WITH
            <br />
            MEANING
          </div>
        </div>

        {/* Content */}
        <div className="pt-4 lg:pt-0">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#b99a73]" />
            <span className="text-[10px] tracking-[0.22em] text-[#987b5c]">
              WHO WE ARE
            </span>
          </div>

          <h2 className="font-serif text-[clamp(38px,5vw,64px)] leading-[1.08] tracking-[-0.04em] text-[#191a17]">
            Architecture is more than creating spaces.
            <span className="text-[#b99a73]"> It is creating experiences.</span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-[#68665f]">
            At Sushrud Architecture Studio, we believe every space
            should have a purpose and every detail should tell a story.
            Our approach brings together thoughtful planning,
            material sensitivity and a deep understanding of how
            people experience the spaces around them.
          </p>

          <p className="mt-5 text-sm leading-8 text-[#68665f]">
            From architectural concepts to carefully considered
            interiors, we explore the relationship between light,
            form, texture and function to create spaces that feel
            personal, timeless and connected to their surroundings.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <a
              href="/contact"
              className="group inline-flex items-center gap-3 border-b border-[#b99a73] pb-3 text-[11px] font-semibold tracking-widest text-[#191a17] transition-colors hover:text-[#a17a51]"
            >
              LET'S WORK TOGETHER
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
