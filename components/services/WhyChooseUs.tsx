
"use client";

import { motion } from "motion/react";
import {
  Award,
  Gem,
  Users,
  HardHat,
  Clock3,
  Lightbulb,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";

const advantages = [
  {
    number: "01",
    title: "Expertise & Experience",
    description:
      "Our knowledge of architecture and project requirements allows us to approach every challenge with confidence and clarity.",
    icon: Award,
  },
  {
    number: "02",
    title: "Commitment to Quality",
    description:
      "We believe in thoughtful design, careful planning, and exceptional attention to detail at every stage.",
    icon: Gem,
  },
  {
    number: "03",
    title: "Client-Centric Approach",
    description:
      "Your ideas, aspirations, and requirements remain at the heart of every decision we make.",
    icon: Users,
  },
  {
    number: "04",
    title: "Skilled Professionals",
    description:
      "Our collaborative approach brings creative vision and technical expertise together.",
    icon: HardHat,
  },
  {
    number: "05",
    title: "Timely Delivery",
    description:
      "Structured planning and clear coordination help maintain project direction and important milestones.",
    icon: Clock3,
  },
  {
    number: "06",
    title: "Custom Solutions",
    description:
      "Every space is different. We develop solutions around your site's potential and individual needs.",
    icon: Lightbulb,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut" as const,
    },
  },
};

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-[#191a17] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-48 top-0 h-[600px] w-[600px] rounded-full border border-[#d9a66d]/[0.07]" />
      <div className="pointer-events-none absolute -right-24 top-24 h-[400px] w-[400px] rounded-full border border-[#d9a66d]/[0.07]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-16 flex flex-col justify-between gap-8 lg:mb-20 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#d9a66d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#d9a66d]">
                The Sushrud Difference
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-light leading-[1.12] tracking-tight text-[#f5f2ec] sm:text-5xl md:text-6xl lg:text-[72px]">
              What makes us
              <br />
              <span className="font-serif italic text-[#d9a66d]">
                different.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-8 text-white/55 lg:pb-2">
            Great architecture is built on more than beautiful design. It
            takes experience, thoughtful decisions, strong collaboration,
            and an uncompromising commitment to quality.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">

          {/* Image panel */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="group relative min-h-[480px] overflow-hidden sm:min-h-[580px] lg:min-h-full"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=90"
              alt="Contemporary architectural interior"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#191a17] via-[#191a17]/15 to-transparent" />

            <div className="absolute inset-0 border border-white/10" />

            {/* Top label */}
            <div className="absolute left-7 top-7 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#d9a66d]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white">
                Our Philosophy
              </span>
            </div>

            {/* Image content */}
            <div className="absolute bottom-0 left-0 right-0 p-7 sm:p-10">
              <span className="mb-5 block text-xs tracking-[0.3em] text-[#d9a66d]">
                DESIGN WITH INTENTION
              </span>

              <h3 className="max-w-sm text-3xl font-light leading-tight text-white sm:text-4xl">
                Creating spaces that
                <span className="font-serif italic text-[#d9a66d]">
                  {" "}mean more.
                </span>
              </h3>

              <div className="mt-8 flex items-center justify-between border-t border-white/20 pt-6">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                  Thoughtfully considered
                </span>

                <MoveUpRight
                  size={20}
                  className="text-[#d9a66d] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </div>

            {/* Decorative corner */}
            <div className="absolute right-0 top-0 h-20 w-20 border-b border-l border-[#d9a66d]/60" />
          </motion.div>

          {/* Feature cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {advantages.map((item) => {
              const Icon = item.icon;

              return (
                <motion.article
                  key={item.number}
                  variants={cardVariants}
                  className="group relative flex min-h-[235px] flex-col justify-between overflow-hidden border border-white/[0.09] bg-white/[0.025] p-6 transition-colors duration-500 hover:border-[#d9a66d]/40 hover:bg-[#d9a66d]/[0.06] sm:p-7"
                >
                  {/* Hover decoration */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full border border-[#d9a66d]/0 transition-all duration-500 group-hover:border-[#d9a66d]/20 group-hover:scale-125" />

                  <div className="relative flex items-center justify-between">
                    <span className="text-xs font-medium tracking-[0.2em] text-[#d9a66d]">
                      / {item.number}
                    </span>

                    <div className="flex h-11 w-11 items-center justify-center border border-[#d9a66d]/25 text-[#d9a66d] transition-all duration-500 group-hover:border-[#d9a66d] group-hover:bg-[#d9a66d] group-hover:text-[#191a17]">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                  </div>

                  <div className="relative mt-10">
                    <h3 className="text-lg font-medium tracking-tight text-[#f5f2ec] transition-colors duration-300 group-hover:text-[#d9a66d] sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-xs leading-7 text-white/45 transition-colors duration-300 group-hover:text-white/65 sm:text-[13px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="h-px w-9 bg-[#d9a66d]/50 transition-all duration-500 group-hover:w-16 group-hover:bg-[#d9a66d]" />

                    <ArrowUpRight
                      size={17}
                      className="text-white/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#d9a66d]"
                    />
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-12 flex flex-col justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center"
        >
          <p className="max-w-xl text-xs leading-7 text-white/45">
            Every detail matters. Every decision has a purpose. Every project
            deserves our complete attention.
          </p>

          <div className="flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d9a66d]">
            <span className="h-px w-8 bg-[#d9a66d]" />
            Built on trust. Defined by quality.
          </div>
        </motion.div>

      </div>
    </section>
  );
}
