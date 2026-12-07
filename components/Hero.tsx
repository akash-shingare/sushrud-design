
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  MoveUpRight,
  Plus,
} from "lucide-react";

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
        relative isolate min-h-screen w-full
        overflow-hidden bg-[#171815]
      "
    >
      {/* BACKGROUND IMAGES */}
      <div className="absolute inset-0 -z-20">
        <AnimatePresence mode="sync">
          <motion.div
            key={project.image}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${project.image})`,
            }}
          />
        </AnimatePresence>
      </div>

      {/* IMAGE OVERLAY */}
      <div className="
        absolute inset-0 -z-10
        bg-gradient-to-r
        from-black/75 via-black/35 to-black/10
      " />

      <div className="
        absolute inset-0 -z-10
        bg-gradient-to-t
        from-black/65 via-transparent to-black/20
      " />

      {/* SUBTLE IMAGE GRAIN */}
      <div className="
        pointer-events-none absolute inset-0 -z-10
        bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(0,0,0,0.22)_100%)]
      " />

      {/* HERO CONTENT */}
      <div className="
        relative mx-auto flex min-h-screen
        max-w-[1500px] flex-col justify-center
        px-5 pb-24 pt-32
        sm:px-10 lg:px-16
      ">

        <div className="flex items-center gap-3">
          {/* LEFT PROJECT SELECTOR */}
          <div className="
            hidden shrink-0 flex-col items-center gap-3
            rounded-full border border-white/[0.15]
            bg-white/[0.07] p-2
            backdrop-blur-2xl
            shadow-[0_8px_35px_rgba(0,0,0,0.2)]
            sm:flex
          ">
            {projects.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setActive(index)}
                aria-label={`View project ${item.id}`}
                aria-pressed={active === index}
                className={`
                  relative flex h-11 w-11
                  items-center justify-center
                  rounded-full text-[11px]
                  font-medium transition-all duration-500
                  ${
                    active === index
                      ? "bg-white text-[#252720]"
                      : "text-white/60 hover:bg-white/10 hover:text-white"
                  }
                `}
              >
                {item.id}
              </button>
            ))}

            <div className="
              my-1 h-5 w-px bg-white/20
            " />

            <span className="
              pb-1 text-[8px] tracking-widest
              text-white/50 [writing-mode:vertical-rl]
            ">
              EXPLORE
            </span>
          </div>

          {/* MAIN GLASS CONTENT CARD */}
          <div className="
            relative w-full max-w-[620px]
            overflow-hidden rounded-[28px]
            border border-white/[0.16]
            bg-black/25
            p-6
            backdrop-blur-xl
            backdrop-saturate-150
            shadow-[0_20px_80px_rgba(0,0,0,0.25)]
            sm:p-9 lg:p-11
          ">

            {/* TOP REFLECTION */}
            <div className="
              pointer-events-none absolute inset-x-0 top-0
              h-px bg-gradient-to-r
              from-transparent via-white/35 to-transparent
            " />

            {/* AMBIENT GLOW */}
            <div className="
              pointer-events-none absolute -left-20 -top-20
              h-52 w-52 rounded-full
              bg-[#00A67E]/[0.08] blur-3xl
            " />

            <AnimatePresence mode="wait">
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="relative"
              >

                {/* CATEGORY */}
                <div className="
                  mb-8 flex flex-wrap items-center gap-3
                ">
                  <span className="
                    h-1.5 w-1.5 rounded-full
                    bg-[#00A67E]
                    shadow-[0_0_12px_#00A67E]
                  " />

                  <span className="
                    text-[10px] font-medium
                    tracking-[0.22em] text-white/70
                  ">
                    {project.category}
                  </span>

                  <span className="
                    ml-auto rounded-full
                    border border-white/15
                    px-3 py-1.5
                    text-[9px] tracking-wider
                    text-white/60
                  ">
                    {project.tag}
                  </span>
                </div>

                {/* HEADING */}
                <h1 className="
                  whitespace-pre-line
                  font-serif text-[clamp(42px,6vw,76px)]
                  font-normal leading-[1.04]
                  tracking-[-0.045em]
                  text-white
                ">
                  {project.title}
                </h1>

                {/* DESCRIPTION */}
                <p className="
                  mt-6 max-w-[450px]
                  text-[13px] leading-[1.9]
                  text-white/65 sm:text-[14px]
                ">
                  {project.description}
                </p>

                {/* PROJECT INFORMATION */}
                <div className="
                  mt-8 grid grid-cols-3
                  border-y border-white/[0.15]
                  py-5
                ">
                  <div>
                    <p className="
                      text-[8px] tracking-[0.17em]
                      text-white/40
                    ">
                      LOCATION
                    </p>
                    <p className="
                      mt-2 text-[10px] font-medium
                      tracking-wide text-white/90
                    ">
                      {project.location}
                    </p>
                  </div>

                  <div className="
                    border-x border-white/[0.12]
                    px-3 sm:px-5
                  ">
                    <p className="
                      text-[8px] tracking-[0.17em]
                      text-white/40
                    ">
                      TIMELINE
                    </p>
                    <p className="
                      mt-2 text-[10px] font-medium
                      tracking-wide text-white/90
                    ">
                      {project.year}
                    </p>
                  </div>

                  <div className="pl-3 sm:pl-5">
                    <p className="
                      text-[8px] tracking-[0.17em]
                      text-white/40
                    ">
                      AREA
                    </p>
                    <p className="
                      mt-2 text-[10px] font-medium
                      tracking-wide text-white/90
                    ">
                      {project.area}
                    </p>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="
                  mt-8 flex flex-wrap items-center gap-3
                ">
                  <a
                    href="#contact"
                    className="
                      group flex items-center gap-3
                      rounded-full bg-white
                      px-5 py-3.5
                      text-[11px] font-semibold
                      text-[#252720]
                      transition-all duration-300
                      hover:bg-[#00A67E] hover:text-white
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

                  <a
                    href="#contact"
                    className="
                      group flex items-center gap-3
                      rounded-full border border-white/20
                      bg-white/[0.06]
                      px-5 py-3.5
                      text-[11px] font-medium
                      text-white backdrop-blur-md
                      transition-all duration-300
                      hover:border-white/40
                      hover:bg-white/15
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

        {/* BOTTOM HERO FOOTER */}
        <div className="
          absolute bottom-8 left-5 right-5
          flex items-end justify-between
          sm:left-10 sm:right-10 lg:left-16 lg:right-16
        ">
          <div className="flex flex-col gap-1">
            <span className="
              text-[9px] tracking-[0.2em]
              text-white/45
            ">
              SUSHRUD ARCHITECTURE STUDIO
            </span>
            <span className="
              text-[10px] text-white/75
            ">
              Designing with purpose. Building with meaning.
            </span>
          </div>

          <div className="
            hidden items-center gap-3 sm:flex
          ">
            <span className="
              text-[9px] tracking-widest text-white/50
            ">
              SCROLL TO EXPLORE
            </span>
            <ArrowRight
              size={14}
              className="text-white/60"
            />
          </div>
        </div>

        {/* MOBILE PROJECT SELECTOR */}
        <div className="
          absolute bottom-[100px] left-5
          flex gap-2 sm:hidden
        ">
          {projects.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              aria-label={`View project ${item.id}`}
              aria-pressed={active === index}
              className={`
                rounded-full border px-4 py-2
                text-[10px] transition-all duration-300
                ${
                  active === index
                    ? "border-white bg-white text-black"
                    : "border-white/20 bg-black/20 text-white"
                }
              `}
            >
              {item.id}
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}
