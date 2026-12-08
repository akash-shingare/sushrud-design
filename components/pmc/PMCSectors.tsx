"use client";

import { motion } from "motion/react";
import {
  GraduationCap,
  HeartHandshake,
  Palette,
  Landmark,
  UsersRound,
  BriefcaseBusiness,
  ArrowUpRight,
} from "lucide-react";

const sectors = [
  {
    number: "01",
    title: "Education & Life Skills",
    description:
      "Supporting initiatives that create opportunities for learning, growth, and skill development.",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Non-profits & NGOs",
    description:
      "Helping mission-driven organisations bring structure and coordination to their initiatives.",
    icon: HeartHandshake,
  },
  {
    number: "03",
    title: "Creative & Cultural Initiatives",
    description:
      "Supporting creative spaces and cultural programmes through thoughtful project coordination.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Government & Public Sector",
    description:
      "Bringing organised planning, stakeholder coordination, and transparent project oversight.",
    icon: Landmark,
  },
  {
    number: "05",
    title: "Community Development",
    description:
      "Helping community-focused projects move forward with collaboration and clear direction.",
    icon: UsersRound,
  },
  {
    number: "06",
    title: "CSR & Corporate Impact",
    description:
      "Supporting impactful initiatives with structured implementation and accountable delivery.",
    icon: BriefcaseBusiness,
  },
];

export default function PMCSectors() {
  return (
    <section className="bg-[#f5f2ec] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#ad8050]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ad8050]">
                Sectors We Serve
              </span>
            </div>
            <h2 className="text-4xl font-light leading-tight text-[#191a17] sm:text-5xl lg:text-6xl">
              Different missions.
              <br />
              <span className="font-serif italic text-[#ad8050]">
                One clear purpose.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-[#191a17]/55">
            Our project management approach adapts to different sectors,
            bringing the right structure and coordination to every
            initiative.
          </p>
        </motion.div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector, index) => {
            const Icon = sector.icon;

            return (
              <motion.article
                key={sector.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: (index % 3) * 0.1 }}
                className="group relative flex min-h-[280px] flex-col justify-between overflow-hidden border border-[#191a17]/10 bg-white/50 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[#ad8050]/50 hover:bg-white sm:p-8"
              >
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border border-[#ad8050]/0 transition-all duration-500 group-hover:scale-125 group-hover:border-[#ad8050]/20" />

                <div className="relative flex items-center justify-between">
                  <span className="text-xs tracking-[0.2em] text-[#ad8050]">
                    / {sector.number}
                  </span>
                  <div className="flex h-12 w-12 items-center justify-center border border-[#ad8050]/30 text-[#ad8050] transition-all duration-500 group-hover:border-[#ad8050] group-hover:bg-[#ad8050] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                </div>

                <div className="relative mt-12">
                  <h3 className="max-w-xs text-xl font-medium leading-snug text-[#191a17] transition-colors group-hover:text-[#ad8050]">
                    {sector.title}
                  </h3>
                  <p className="mt-4 text-xs leading-7 text-[#191a17]/55">
                    {sector.description}
                  </p>
                </div>

                <div className="relative mt-7 flex items-center justify-between border-t border-[#191a17]/10 pt-5">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-[#191a17]/40">
                    Sector expertise
                  </span>
                  <ArrowUpRight
                    size={17}
                    className="text-[#ad8050] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}