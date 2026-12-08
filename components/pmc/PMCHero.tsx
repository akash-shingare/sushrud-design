"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";

export default function PMCHero() {
  return (
    <section className="relative flex min-h-[680px] items-end overflow-hidden bg-[#191a17] px-5 pb-12 pt-32 sm:min-h-[740px] sm:px-8 sm:pb-16 lg:min-h-[820px] lg:px-12 lg:pb-20">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=90')",
        }}
      />

      <div className="absolute inset-0 bg-[#151612]/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#191a17]/95 via-[#191a17]/70 to-[#191a17]/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#191a17] via-[#191a17]/20 to-[#191a17]/20" />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-7 flex items-center gap-3 sm:mb-9"
        >
          <span className="h-px w-8 bg-[#d9a66d] sm:w-10" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#d9a66d] sm:text-[10px] sm:tracking-[0.35em]">
            Project Management Consultancy
          </span>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-[1fr_280px] lg:items-end lg:gap-16">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12 }}
              className="max-w-5xl text-[clamp(2.8rem,8vw,5.5rem)] font-light leading-[1.08] tracking-[-0.045em] text-[#f5f2ec] sm:text-6xl md:text-7xl lg:text-[88px]"
            >
              Turning vision
              <br />
              into{" "}
              <span className="font-serif italic text-[#d9a66d]">
                reality.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-6 max-w-xl text-[13px] leading-7 text-white/65 sm:mt-8 sm:text-base sm:leading-8"
            >
              Strategic project management that brings clarity, structure,
              and accountability to every stage of your project.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="hidden border-l border-white/20 py-3 pl-7 lg:block"
          >
            <span className="block font-serif text-6xl text-[#d9a66d]">
              15+
            </span>
            <span className="mt-3 block text-[10px] uppercase tracking-[0.25em] text-white/60">
              Years of experience
            </span>
            <p className="mt-5 max-w-[220px] text-xs leading-7 text-white/50">
              Experience, coordination, and a commitment to delivering
              projects with purpose.
            </p>
            <MoveUpRight className="mt-7 text-[#d9a66d]" size={22} />
          </motion.div>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-14 h-px origin-left bg-white/20 sm:mt-20"
        />

        <div className="mt-4 flex flex-col gap-2 text-[9px] uppercase tracking-[0.16em] text-white/45 sm:mt-5 sm:flex-row sm:justify-between sm:gap-4 sm:tracking-[0.2em]">
          <span>Mumbai Metropolitan Region</span>
          <span>Planning / Coordination / Delivery</span>
        </div>
      </div>
    </section>
  );
}