
"use client";

import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function ServicesHero() {
  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#191a17] pt-28 md:min-h-[720px]">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=90')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-[#191a17] via-[#191a17]/85 to-[#191a17]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#191a17] via-transparent to-[#191a17]/20" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d9a66d]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#d9a66d]">
              What We Do
            </span>
          </div>

          <h1 className="text-5xl font-light leading-[1.08] tracking-tight text-[#f5f2ec] sm:text-6xl md:text-7xl lg:text-[88px]">
            Expertise that
            <br />
            builds{" "}
            <span className="font-serif italic text-[#d9a66d]">
              possibilities.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-sm leading-8 text-white/65 sm:text-base">
            Every successful project begins with the right expertise. We bring
            thoughtful evaluation, creative design, and professional
            coordination together to turn your vision into reality.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="#our-services"
              className="group inline-flex items-center gap-4 bg-[#d9a66d] px-7 py-4 text-sm font-semibold text-[#191a17] transition hover:bg-[#e7bb89]"
            >
              Explore Our Services
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#f5f2ec] transition hover:text-[#d9a66d]"
            >
              Discuss Your Project
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-24 flex items-center gap-4 text-[10px] uppercase tracking-[0.25em] text-white/45"
        >
          <ArrowDown size={15} className="text-[#d9a66d]" />
          <span>Discover our approach</span>
        </motion.div>
      </div>

      <div className="absolute bottom-0 right-0 hidden h-40 w-40 border-l border-t border-[#d9a66d]/20 lg:block" />
    </section>
  );
}
