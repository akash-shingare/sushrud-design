"use client";

import { motion } from "motion/react";
import { ArrowUpRight, Building2, Landmark, ShieldCheck } from "lucide-react";

const credentials = [
  {
    icon: Building2,
    title: "BMC",
    subtitle: "Empanelled & approved PMC",
  },
  {
    icon: Landmark,
    title: "MHADA",
    subtitle: "Empanelled & approved PMC",
  },
  {
    icon: ShieldCheck,
    title: "SRA",
    subtitle: "Empanelled & approved PMC",
  },
];

export default function PMCIntro() {
  return (
    <section
      id="who-we-are"
      className="bg-[#f5f2ec] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#ad8050]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ad8050]">
              Who We Are
            </span>
          </div>

          <h2 className="text-4xl font-light leading-[1.15] tracking-tight text-[#191a17] sm:text-5xl lg:text-6xl">
            Structure behind
            <br />
            every <span className="font-serif italic text-[#ad8050]">vision.</span>
          </h2>

          <div className="mt-10 flex items-center gap-5 border-t border-[#191a17]/15 pt-7">
            <span className="font-serif text-6xl text-[#ad8050]">15+</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#191a17]">
                Years of experience
              </p>
              <p className="mt-2 text-xs leading-6 text-[#191a17]/55">
                Experience and established relationships across the region.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="text-lg leading-9 text-[#191a17]/75 sm:text-xl">
            <strong className="font-semibold text-[#191a17]">PMC (Project Management Consultant)</strong>{" "}
            is the strategic arm that ensures every initiative is delivered
            with clarity, efficiency, and measurable impact. We bring
            structure to vision—turning ideas into actionable, scalable, and
            timely outcomes.
          </p>

          <p className="mt-7 text-sm leading-8 text-[#191a17]/60">
            We, <strong className="text-[#191a17]">Sushrud Designs</strong>, would like
            to introduce ourselves as an empanelled and approved PMC at BMC,
            MHADA, and SRA for the Mumbai Metropolitan Region. With more than
            46 years of experience, we have developed strong associations
            with government authorities.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {credentials.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="border border-[#191a17]/10 bg-white/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ad8050]/50"
                >
                  <Icon size={21} strokeWidth={1.5} className="text-[#ad8050]" />
                  <h3 className="mt-5 text-lg font-medium text-[#191a17]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[10px] leading-5 text-[#191a17]/50">
                    {item.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <a
            href="#what-we-do"
            className="group mt-9 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#ad8050]"
          >
            Discover our role
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}