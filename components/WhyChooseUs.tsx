
"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  DraftingCompass,
  Gem,
  Lightbulb,
  Leaf,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Thoughtful Design",
    description:
      "Every space is carefully designed around its purpose, people, and surroundings.",
    icon: DraftingCompass,
  },
  {
    number: "02",
    title: "Attention to Detail",
    description:
      "We believe exceptional architecture lives in the smallest details and finishes.",
    icon: Gem,
  },
  {
    number: "03",
    title: "Creative Thinking",
    description:
      "Fresh perspectives and innovative ideas turn everyday spaces into experiences.",
    icon: Lightbulb,
  },
  {
    number: "04",
    title: "Sustainable Approach",
    description:
      "We embrace materials and design decisions that respect nature and the future.",
    icon: Leaf,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="approach"
      className="overflow-hidden bg-[#f3f1eb] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative h-[420px] overflow-hidden sm:h-[550px] lg:h-[650px]">
              <img
                src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1400&q=90"
                alt="Modern architectural interior"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-black/10" />
            </div>

            <div className="absolute -bottom-5 right-0 bg-[#292b26] px-7 py-6 text-white sm:-right-5 sm:px-10 sm:py-8">
              <p className="font-serif text-4xl">Design</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-white/60">
                With a Purpose
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#b58a53]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a17b4c]">
                  Why Sushrud
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-tight text-[#292b26] sm:text-5xl lg:text-6xl">
                More Than
                <br />
                Just Spaces.
                <br />
                <span className="text-[#a18b70]">
                  We Create Experiences.
                </span>
              </h2>

              <p className="mt-6 max-w-lg text-sm leading-8 text-[#77766f]">
                We believe architecture is more than creating buildings.
                It is about understanding people, respecting context,
                and designing spaces that inspire everyday living.
              </p>
            </motion.div>

            {/* Reasons */}
            <div className="mt-10">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;

                return (
                  <motion.div
                    key={reason.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group flex gap-5 border-t border-[#292b26]/15 py-5"
                  >
                    <span className="pt-1 text-xs text-[#b58a53]">
                      {reason.number}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="font-serif text-xl text-[#292b26] sm:text-2xl">
                          {reason.title}
                        </h3>

                        <Icon
                          size={21}
                          strokeWidth={1.4}
                          className="shrink-0 text-[#b58a53] transition-transform duration-300 group-hover:-translate-y-1"
                        />
                      </div>

                      <p className="mt-2 max-w-md text-xs leading-6 text-[#77766f] sm:text-sm">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#292b26]"
            >
              Let&apos;s Work Together
              <ArrowUpRight
                size={17}
                className="text-[#b58a53] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
