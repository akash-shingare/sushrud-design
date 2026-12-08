
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ArrowRight } from "lucide-react";

const projects = [
  {
    id: "01",
    category: "RESIDENTIAL ARCHITECTURE",
    title: "Spaces that\nbreathe with life.",
    description:
      "Thoughtfully designed residences where natural light, materiality and spatial harmony come together to create meaningful living experiences.",
    location: "MUMBAI, INDIA",
    year: "2025 — 2026",
    area: "4,200 SQ.FT.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2400&q=90",
    tag: "01 / RESIDENCE",
  },
  {
    id: "02",
    category: "CONTEMPORARY INTERIORS",
    title: "Designed around\nthe feeling.",
    description:
      "A thoughtful exploration of textures, warm materials and understated forms, creating interiors that feel timeless, personal and effortless.",
    location: "PUNE, INDIA",
    year: "2025 — 2026",
    area: "2,800 SQ.FT.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2400&q=90",
    tag: "02 / INTERIORS",
  },
  {
    id: "03",
    category: "MODERN ARCHITECTURE",
    title: "Beyond the\nordinary form.",
    description:
      "Exploring the relationship between geometry, landscape and light through architecture that responds to its surroundings.",
    location: "LONAVALA, INDIA",
    year: "2024 — 2025",
    area: "5,600 SQ.FT.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=2400&q=90",
    tag: "03 / VILLA",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);
  const project = projects[active];

  return (
    <section
      id="home"
      className="
        relative isolate w-full overflow-hidden
        bg-[#191a17] text-white
        min-h-[700px]
        lg:min-h-[760px]
      "
    >
      {/* BACKGROUND IMAGE */}
      <div className="absolute inset-0 -z-20">
        <AnimatePresence mode="sync">
          <motion.div
            key={project.image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${project.image})`,
            }}
          />
        </AnimatePresence>
      </div>

      {/* BACKGROUND OVERLAYS */}
      <div
        className="
          absolute inset-0 -z-10
          bg-gradient-to-r
          from-black/80 via-black/45 to-black/15
        "
      />

      <div
        className="
          absolute inset-0 -z-10
          bg-gradient-to-t
          from-black/75 via-transparent to-black/30
        "
      />

      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.25)_100%)]
        "
      />

      {/* MAIN CONTENT */}
      <div
        className="
          relative mx-auto flex w-full max-w-[1440px]
          flex-col justify-center
          px-5 pt-28 pb-36
          sm:px-8 sm:pt-32
          lg:min-h-[760px]
          lg:px-14 lg:py-28
          xl:px-20
        "
      >
        <div className="flex w-full items-center gap-5 lg:gap-7">

          {/* DESKTOP PROJECT SELECTOR */}
          <div
            className="
              hidden shrink-0 flex-col items-center gap-3
              rounded-full border border-[#d9a66d]/25
              bg-[#191a17]/50 p-2
              shadow-xl backdrop-blur-2xl
              sm:flex
            "
          >
            {projects.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActive(index)}
                aria-label={`View project ${item.id}`}
                aria-pressed={active === index}
                className={`
                  flex h-10 w-10 items-center justify-center
                  rounded-full text-[11px] font-medium
                  transition-all duration-300
                  ${
                    active === index
                      ? "bg-[#d9a66d] text-[#191a17] shadow-[0_0_18px_rgba(217,166,109,0.25)]"
                      : "text-white/60 hover:bg-[#d9a66d]/15 hover:text-[#d9a66d]"
                  }
                `}
              >
                {item.id}
              </button>
            ))}

            <div className="my-1 h-5 w-px bg-white/20" />

            <span
              className="
                pb-1 text-[8px] tracking-[0.2em]
                text-[#d9a66d]/70 [writing-mode:sideways-lr]
              "
            >
              EXPLORE
            </span>
          </div>

          {/* GLASS CONTENT CARD */}
          <div
            className="
              relative w-full max-w-[590px]
              overflow-hidden rounded-[24px]
              border border-white/20
              bg-black/30 p-5
              shadow-[0_20px_80px_rgba(0,0,0,0.3)]
              backdrop-blur-xl backdrop-saturate-150
              sm:rounded-[28px] sm:p-8
              lg:p-9
              xl:p-10
            "
          >
            {/* TOP REFLECTION */}
            <div
              className="
                pointer-events-none absolute inset-x-0 top-0
                h-px bg-gradient-to-r
                from-transparent via-[#d9a66d]/50 to-transparent
              "
            />

            {/* AMBIENT GLOW */}
            <div
              className="
                pointer-events-none absolute -left-20 -top-20
                h-48 w-48 rounded-full
                bg-[#d9a66d]/10 blur-3xl
              "
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                {/* CATEGORY */}
                <div
                  className="
                    mb-6 flex flex-wrap items-center gap-2.5
                    sm:mb-7
                  "
                >
                  <span
                    className="
                      h-1.5 w-1.5 shrink-0 rounded-full
                      bg-[#d9a66d]
                      shadow-[0_0_12px_#d9a66d]
                    "
                  />

                  <span
                    className="
                      text-[9px] font-medium
                      tracking-[0.18em] text-white/75
                      sm:text-[10px]
                    "
                  >
                    {project.category}
                  </span>

                  <span
                    className="
                      ml-auto rounded-full
                      border border-[#d9a66d]/30
                      px-2.5 py-1
                      text-[8px] tracking-wider
                      text-[#d9a66d]
                      sm:text-[9px]
                    "
                  >
                    {project.tag}
                  </span>
                </div>

                {/* HEADING */}
                <h1
                  className="
                    whitespace-pre-line font-serif
                    text-[clamp(38px,5.5vw,68px)]
                    font-normal leading-[1.06]
                    tracking-[-0.045em] text-white
                  "
                >
                  {project.title}
                </h1>

                {/* DESCRIPTION */}
                <p
                  className="
                    mt-5 max-w-[430px]
                    text-[12px] leading-[1.85]
                    text-white/70
                    sm:mt-6 sm:text-[13px]
                  "
                >
                  {project.description}
                </p>

                {/* PROJECT DETAILS */}
                <div
                  className="
                    mt-6 grid grid-cols-3
                    border-y border-white/15
                    py-4 sm:mt-7 sm:py-5
                  "
                >
                  <div className="min-w-0 pr-2">
                    <p className="text-[8px] tracking-[0.14em] text-white/45">
                      LOCATION
                    </p>

                    <p
                      className="
                        mt-2 break-words
                        text-[9px] font-medium
                        tracking-wide text-white/90
                        sm:text-[10px]
                      "
                    >
                      {project.location}
                    </p>
                  </div>

                  <div
                    className="
                      min-w-0 border-x border-white/15
                      px-2 sm:px-4
                    "
                  >
                    <p className="text-[8px] tracking-[0.14em] text-white/45">
                      TIMELINE
                    </p>

                    <p
                      className="
                        mt-2 break-words
                        text-[9px] font-medium
                        tracking-wide text-white/90
                        sm:text-[10px]
                      "
                    >
                      {project.year}
                    </p>
                  </div>

                  <div className="min-w-0 pl-2 sm:pl-4">
                    <p className="text-[8px] tracking-[0.14em] text-white/45">
                      AREA
                    </p>

                    <p
                      className="
                        mt-2 break-words
                        text-[9px] font-medium
                        tracking-wide text-white/90
                        sm:text-[10px]
                      "
                    >
                      {project.area}
                    </p>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div
                  className="
                    mt-6 flex flex-wrap items-center gap-3
                    sm:mt-7
                  "
                >
                  {/* PRIMARY BUTTON */}
                  <a
                    href="#contact"
                    className="
                      group inline-flex items-center
                      justify-center gap-2.5
                      rounded-full bg-[#d9a66d]
                      px-4 py-3
                      text-[10px] font-semibold
                      text-[#191a17]
                      shadow-[0_5px_20px_rgba(217,166,109,0.15)]
                      transition-all duration-300
                      hover:-translate-y-0.5
                      hover:bg-[#e6b982]
                      hover:shadow-[0_8px_25px_rgba(217,166,109,0.25)]
                      sm:px-5 sm:text-[11px]
                    "
                  >
                    Book a Consultation

                    <ArrowUpRight
                      size={15}
                      className="
                        transition-transform duration-300
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                      "
                    />
                  </a>

                  {/* SECONDARY BUTTON */}
                  <a
                    href="#contact"
                    className="
                      group inline-flex items-center
                      justify-center gap-2.5
                      rounded-full border border-[#d9a66d]/40
                      bg-[#191a17]/35
                      px-4 py-3
                      text-[10px] font-medium
                      text-[#e6c49e] backdrop-blur-md
                      transition-all duration-300
                      hover:-translate-y-0.5
                      hover:border-[#d9a66d]
                      hover:bg-[#d9a66d]/15
                      hover:text-[#f0d4b3]
                      sm:px-5 sm:text-[11px]
                    "
                  >
                    Start a Project

                    <ArrowUpRight
                      size={15}
                      className="
                        transition-transform duration-300
                        group-hover:translate-x-0.5
                        group-hover:-translate-y-0.5
                      "
                    />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* MOBILE PROJECT SELECTOR */}
        <div className="mt-5 flex items-center gap-2 sm:hidden">
          <span
            className="
              mr-2 text-[8px] tracking-[0.2em]
              text-[#d9a66d]/70
            "
          >
            EXPLORE
          </span>

          {projects.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              aria-label={`View project ${item.id}`}
              aria-pressed={active === index}
              className={`
                flex h-9 w-9 items-center justify-center
                rounded-full border text-[10px]
                transition-all duration-300
                ${
                  active === index
                    ? "border-[#d9a66d] bg-[#d9a66d] text-[#191a17]"
                    : "border-white/25 bg-black/20 text-white hover:border-[#d9a66d]/60 hover:text-[#d9a66d]"
                }
              `}
            >
              {item.id}
            </button>
          ))}
        </div>

        {/* BOTTOM FOOTER */}
        <div
          className="
            absolute bottom-6 left-5 right-5
            flex items-end justify-between
            sm:bottom-7 sm:left-8 sm:right-8
            lg:left-14 lg:right-14
            xl:left-20 xl:right-20
          "
        >
          <div className="flex flex-col gap-1">
            <span
              className="
                text-[8px] tracking-[0.18em]
                text-[#d9a66d]/75 sm:text-[9px]
              "
            >
              SUSHRUD ARCHITECTURE STUDIO
            </span>

            <span className="text-[9px] text-white/75 sm:text-[10px]">
              Designing with purpose. Building with meaning.
            </span>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <span
              className="
                text-[9px] tracking-widest
                text-white/50
              "
            >
              SCROLL TO EXPLORE
            </span>

            <ArrowRight size={14} className="text-[#d9a66d]" />
          </div>
        </div>
      </div>
    </section>
  );
}
