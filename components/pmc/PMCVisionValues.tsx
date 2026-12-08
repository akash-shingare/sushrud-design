"use client";

import { motion } from "motion/react";
import {
  Eye,
  MessageCircle,
  Scale,
  RefreshCw,
  Target,
} from "lucide-react";

const values = [
  {
    number: "01",
    title: "Clarity",
    description: "Clear communication and thoughtful planning at every stage.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "Integrity",
    description: "Honesty in commitments and responsibility in execution.",
    icon: Scale,
  },
  {
    number: "03",
    title: "Adaptability",
    description: "The ability to respond thoughtfully to changing contexts.",
    icon: RefreshCw,
  },
  {
    number: "04",
    title: "Impact",
    description: "Keeping meaningful outcomes at the core of every decision.",
    icon: Target,
  },
];

export default function PMCVisionValues() {
  return (
    <section
      id="vision-values"
      className="bg-[#191a17] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#d9a66d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d9a66d]">
              What Guides Us
            </span>
          </div>
          <h2 className="text-4xl font-light text-[#f5f2ec] sm:text-5xl lg:text-6xl">
            Guided by purpose.
            <br />
            <span className="font-serif italic text-[#d9a66d]">
              Driven by values.
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-[360px] flex-col justify-between overflow-hidden border border-[#d9a66d]/25 bg-[#d9a66d] p-8 sm:p-10 lg:min-h-full"
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full border border-[#191a17]/15" />
            <div className="pointer-events-none absolute -right-6 -top-6 h-44 w-44 rounded-full border border-[#191a17]/15" />

            <div className="relative flex items-center gap-3">
              <Eye size={20} strokeWidth={1.5} className="text-[#191a17]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#191a17]/70">
                Our Vision
              </span>
            </div>

            <div className="relative">
              <h3 className="font-serif text-4xl italic leading-tight text-[#191a17] sm:text-5xl">
                Turning vision into reality.
              </h3>
              <p className="mt-7 max-w-md text-sm leading-8 text-[#191a17]/75">
                To be a trusted partner in turning vision into reality
                through clear planning, collaborative execution, and
                accountable delivery.
              </p>
            </div>

            <div className="relative flex items-center justify-between border-t border-[#191a17]/20 pt-5">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#191a17]/60">
                Our guiding direction
              </span>
              <span className="text-xs font-semibold text-[#191a17]">
                01 / Vision
              </span>
            </div>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className="group flex min-h-[220px] flex-col justify-between border border-white/10 bg-white/[0.025] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#d9a66d]/40 hover:bg-[#d9a66d]/[0.06] sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-[#d9a66d]">
                      / {item.number}
                    </span>
                    <Icon
                      size={22}
                      strokeWidth={1.4}
                      className="text-[#d9a66d] transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="mt-10">
                    <h3 className="text-xl font-medium text-[#f5f2ec] transition-colors group-hover:text-[#d9a66d]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs leading-7 text-white/45">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}