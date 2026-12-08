"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";

const approachPoints = [
  "Strategic thinking backed by practical execution",
  "Collaborative coordination across project teams",
  "Consistent monitoring and accountable delivery",
  "Flexible planning shaped around project needs",
];

export default function PMCApproach() {
  return (
    <section className="bg-[#f5f2ec] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#ad8050]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ad8050]">
              Our Approach
            </span>
          </div>
          <h2 className="max-w-4xl text-4xl font-light leading-tight text-[#191a17] sm:text-5xl lg:text-6xl">
            Thoughtful strategy.
            <br />
            <span className="font-serif italic text-[#ad8050]">
              Purposeful execution.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="group relative min-h-[420px] overflow-hidden sm:min-h-[570px]"
          >
            <img
              src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90"
              alt="Modern collaborative workspace"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#191a17]/75 via-transparent to-transparent" />
            <div className="absolute left-7 top-7 border border-white/40 px-4 py-3 text-[9px] uppercase tracking-[0.25em] text-white">
              A collaborative mindset
            </div>
            <div className="absolute bottom-0 left-0 p-8 sm:p-10">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#d9a66d]">
                Clarity / Collaboration / Consistency
              </span>
              <p className="mt-4 max-w-md font-serif text-3xl italic leading-snug text-white sm:text-4xl">
                Better coordination creates better outcomes.
              </p>
            </div>
            <div className="absolute right-0 top-0 h-20 w-20 border-b border-l border-[#d9a66d]/70" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.12 }}
          >
            <p className="text-lg leading-9 text-[#191a17]/75">
              At PMC, we blend strategic thinking with hands-on execution to
              ensure that every project not only meets its goals, but strives
              to exceed expectations.
            </p>

            <p className="mt-6 text-sm leading-8 text-[#191a17]/55">
              Our approach is rooted in clarity, collaboration, and
              consistency, tailored to suit diverse sectors and
              impact-driven missions.
            </p>

            <div className="mt-10 border-t border-[#191a17]/15 pt-7">
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#191a17]">
                How we work
              </h3>

              <div className="mt-6 space-y-5">
                {approachPoints.map((point, index) => (
                  <motion.div
                    key={point}
                    initial={{ opacity: 0, x: 15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-[#ad8050]/40 text-[#ad8050]">
                      <Check size={13} />
                    </span>
                    <p className="text-sm leading-7 text-[#191a17]/70">
                      {point}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <a
              href="#vision-values"
              className="group mt-10 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ad8050]"
            >
              Explore our vision and values
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}