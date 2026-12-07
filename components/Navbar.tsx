
"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";

const links = ["Studio", "Projects", "Approach", "Contact"];

export default function Navbar() {
  return (
    <div className="fixed top-5 left-0 z-50 w-full px-4 sm:px-8">

      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="
          mx-auto flex max-w-6xl
          items-center justify-between gap-3
        "
      >

        {/* LEFT - LOGO */}
        <a
          href="/"
          className="group/logo flex shrink-0 items-center gap-2.5"
        >
          <div className="
            relative flex h-10 w-10 shrink-0
            items-center justify-center overflow-hidden
            rounded-xl border border-black/[0.08]
            bg-white/65 backdrop-blur-xl
            shadow-[0_4px_20px_rgba(0,0,0,0.08)]
            transition-all duration-300
            group-hover/logo:border-[#00A67E]/40
          ">
            <span className="
              font-serif text-2xl font-semibold
              text-[#252720]
            ">
              S
            </span>
          </div>

          <div className="hidden flex-col sm:flex">
            <span className="
              text-[15px] font-semibold leading-tight
              tracking-[0.16em] text-[#252720]
            ">
              SUSHRUD
            </span>

            <span className="
              mt-1 text-[8px] font-medium
              uppercase tracking-[0.2em]
              text-black/45
            ">
              Architecture & Design
            </span>
          </div>
        </a>


        {/* CENTER - NAVIGATION PILL */}
        <div className="
          relative hidden items-center gap-1
          rounded-full border border-black/[0.08]
          bg-white/65 p-1.5
          shadow-[0_8px_30px_rgba(0,0,0,0.08)]
          backdrop-blur-2xl
          backdrop-saturate-150
          md:flex
        ">

          {/* Top reflection */}
          <div className="
            pointer-events-none absolute inset-x-8 top-0
            h-px bg-gradient-to-r
            from-transparent via-white to-transparent
          " />

          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="
                group/link relative rounded-full
                px-5 py-2.5
                text-[12px] font-medium tracking-wide
                text-[#252720]/65
                transition-all duration-300
                hover:bg-black/[0.04]
                hover:text-[#252720]
              "
            >
              {link}

              <span className="
                absolute bottom-1 left-1/2
                h-px w-0 -translate-x-1/2
                bg-[#00A67E]
                transition-all duration-300
                group-hover/link:w-1/3
              " />
            </a>
          ))}
        </div>


        {/* RIGHT - CTA BUTTON */}
        <a
          href="#contact"
          className="group/button hidden sm:block"
        >
          <div className="
            relative flex items-center gap-2
            overflow-hidden rounded-full
            border border-black/[0.08]
            bg-[#252720]
            px-5 py-3
            text-[12px] font-medium
            text-white
            shadow-[0_6px_25px_rgba(0,0,0,0.12)]
            transition-all duration-300
            hover:bg-[#00A67E]
          ">

            <span className="
              pointer-events-none absolute inset-0
              -translate-x-full
              bg-gradient-to-r
              from-transparent via-white/[0.15]
              to-transparent
              transition-transform duration-700
              group-hover/button:translate-x-full
            " />

            <span className="relative">
              Start a Project
            </span>

            <ArrowUpRight
              size={15}
              className="
                relative transition-transform duration-300
                group-hover/button:translate-x-0.5
                group-hover/button:-translate-y-0.5
              "
            />
          </div>
        </a>


        {/* MOBILE MENU */}
        <button
          aria-label="Open menu"
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full border border-black/[0.08]
            bg-white/65 text-[#252720]
            shadow-[0_4px_20px_rgba(0,0,0,0.08)]
            backdrop-blur-xl
            transition-all duration-300
            hover:bg-white
            md:hidden
          "
        >
          <Menu size={19} />
        </button>

      </motion.nav>
    </div>
  );
}
