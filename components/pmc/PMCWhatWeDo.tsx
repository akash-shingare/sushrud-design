"use client";

import { motion } from "motion/react";
import {
  CalendarDays,
  Users,
  ChartNoAxesCombined,
  ShieldCheck,
  FileCheck2,
  ArrowUpRight,
} from "lucide-react";

const responsibilities = [
  {
    number: "01",
    title: "Project Planning & Timelines",
    description:
      "Design and implement structured project timelines and workflows that keep every stage moving with direction and purpose.",
    icon: CalendarDays,
  },
  {
    number: "02",
    title: "Team & Stakeholder Coordination",
    description:
      "Coordinate cross-functional teams and external stakeholders to encourage clear communication and effective collaboration.",
    icon: Users,
  },
  {
    number: "03",
    title: "Progress & Risk Management",
    description:
      "Monitor project progress, identify potential challenges, and mitigate risks proactively before they affect delivery.",
    icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Quality & Budget Alignment",
    description:
      "Ensure projects align with their mission, quality standards, agreed scope, and budget expectations.",
    icon: ShieldCheck,
  },
  {
    number: "05",
    title: "Documentation & Reporting",
    description:
      "Maintain seamless documentation and reporting to support transparency, accountability, and informed decisions.",
    icon: FileCheck2,
  },
];

export default function PMCWhatWeDo() {
  return (
    <section
      id="what-we-do"
      className="relative overflow-hidden bg-[#191a17] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full border border-[#d9a66d]/10" />
      <div className="pointer-events-none absolute -right-20 top-40 h-[300px] w-[300px] rounded-full border border-[#d9a66d]/10" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d9a66d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#d9a66d]">
                What We Do
              </span>
            </div>
            <h2 className="max-w-3xl text-4xl font-light leading-tight text-[#f5f2ec] sm:text-5xl lg:text-6xl">
              Bringing every
              <br />
              moving part{" "}
              <span className="font-serif italic text-[#d9a66d]">
                together.
              </span>
            </h2>
          </div>

          <p className="text-sm leading-8 text-white/50">
            From the first plan to the final report, we bring people,
            processes, and priorities together to keep projects on track.
          </p>
        </motion.div>

        <div className="border-t border-white/15">
          {responsibilities.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                className="group grid gap-5 border-b border-white/15 py-8 transition-colors duration-300 hover:bg-white/[0.025] sm:grid-cols-[55px_55px_1fr_30px] sm:items-center sm:gap-6 sm:px-4"
              >
                <span className="text-xs tracking-[0.2em] text-[#d9a66d]">
                  / {item.number}
                </span>

                <div className="flex h-12 w-12 items-center justify-center border border-[#d9a66d]/25 text-[#d9a66d] transition-all duration-300 group-hover:border-[#d9a66d] group-hover:bg-[#d9a66d] group-hover:text-[#191a17]">
                  <Icon size={21} strokeWidth={1.5} />
                </div>

                <div>
                  <h3 className="text-xl font-light text-[#f5f2ec] transition-colors group-hover:text-[#d9a66d] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-xs leading-7 text-white/45 sm:text-[13px]">
                    {item.description}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="hidden text-white/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d9a66d] sm:block"
                />
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-between gap-4"
        >
          <p className="max-w-xl text-xs leading-7 text-white/40">
            Clear processes. Connected teams. Consistent project oversight.
          </p>
          <span className="text-[10px] uppercase tracking-[0.22em] text-[#d9a66d]">
            Planning with purpose
          </span>
        </motion.div>
      </div>
    </section>
  );
}