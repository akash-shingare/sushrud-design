
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Architecture",
    subtitle: "Spaces with purpose.",
    description:
      "We create thoughtful architectural spaces that balance form, function, context and timeless design.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=90",
    category: "RESIDENTIAL / COMMERCIAL",
  },
  {
    number: "02",
    title: "Interior Design",
    subtitle: "Interiors that inspire.",
    description:
      "We transform interiors into meaningful experiences through materials, lighting, textures and thoughtful details.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=90",
    category: "INTERIOR / SPATIAL DESIGN",
  },
  {
    number: "03",
    title: "Landscape",
    subtitle: "Nature meets design.",
    description:
      "We connect built environments with nature to create peaceful, functional and sustainable outdoor spaces.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=90",
    category: "OUTDOOR / LANDSCAPE",
  },
  {
    number: "04",
    title: "Planning",
    subtitle: "Ideas into reality.",
    description:
      "From initial concepts to detailed planning, we bring clarity and direction to every stage of a project.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=90",
    category: "CONCEPT / CONSULTATION",
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState(0);

  const currentService = services[active];

  return (
    <section
      id="services"
      className="overflow-hidden bg-[#f3f1eb] py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end lg:mb-20">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-[#b58a53]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a17b4c]">
                What We Create
              </span>
            </div>

            <h2 className="font-serif text-5xl leading-[1.05] tracking-tight text-[#292b26] sm:text-6xl lg:text-7xl">
              Our
              <br />
              <span className="text-[#a18b70]">Expertise.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#77766f] md:pb-2">
            Thoughtful design, meaningful spaces and
            architecture that creates a lasting impression.
          </p>
        </div>

        {/* Interactive Showcase */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* Service List */}
          <div className="flex flex-col">
            <div className="mb-5 border-b border-[#292b26]/15 pb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#99958b]">
              Our Capabilities
            </div>

            {services.map((service, index) => {
              const isActive = active === index;

              return (
                <button
                  key={service.number}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  className="group border-b border-[#292b26]/15 py-6 text-left sm:py-8"
                >
                  <div className="flex items-center gap-5">
                    <span
                      className={`text-xs tracking-widest transition-colors ${
                        isActive ? "text-[#b58a53]" : "text-[#a8a49a]"
                      }`}
                    >
                      {service.number}
                    </span>

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-serif text-3xl transition-all duration-300 sm:text-4xl lg:text-[42px] ${
                          isActive
                            ? "translate-x-2 text-[#292b26]"
                            : "text-[#aaa69c] group-hover:text-[#55564f]"
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <motion.span
                      animate={{
                        rotate: isActive ? 45 : 0,
                        color: isActive ? "#b58a53" : "#99958b",
                      }}
                      className="shrink-0"
                    >
                      <Plus size={23} strokeWidth={1.3} />
                    </motion.span>
                  </div>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-md pl-10 pt-4 text-sm leading-7 text-[#77766f] sm:pl-12">
                          {service.description}
                        </p>

                        <div className="pl-10 pt-4 sm:pl-12">
                          <span className="text-[9px] font-semibold tracking-[0.2em] text-[#b58a53]">
                            {service.category}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              );
            })}

            <a
              href="#contact"
              className="group mt-9 inline-flex w-fit items-center gap-5 bg-[#292b26] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-white transition-colors hover:bg-[#a17b4c]"
            >
              Discuss Your Project
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* Image Showcase */}
          <div className="relative min-h-[400px] overflow-hidden bg-[#dedbd2] sm:min-h-[520px] lg:min-h-[650px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentService.number}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.55 }}
                className="absolute inset-0"
              >
                <img
                  src={currentService.image}
                  alt={currentService.title}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                <div className="absolute left-6 top-6 sm:left-9 sm:top-9">
                  <span className="border border-white/40 bg-black/10 px-4 py-2 text-[9px] font-medium tracking-[0.2em] text-white backdrop-blur-sm">
                    {currentService.category}
                  </span>
                </div>

                <div className="absolute bottom-8 left-6 right-6 text-white sm:bottom-12 sm:left-10 sm:right-10">
                  <span className="mb-3 block text-xs tracking-[0.2em] text-white/70">
                    {currentService.number} / 04
                  </span>

                  <h3 className="font-serif text-4xl sm:text-5xl lg:text-6xl">
                    {currentService.subtitle}
                  </h3>

                  <div className="mt-6 h-px w-full bg-white/35" />

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/70">
                      SUSHRUD ARCHITECTURE STUDIO
                    </span>

                    <span className="text-xs tracking-widest">
                      {currentService.number}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
