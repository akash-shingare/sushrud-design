
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "They understood our vision and transformed it into a beautiful space that feels truly like home.",
    name: "Rahul Sharma",
    role: "Residential Client",
    project: "Residential Project",
  },
  {
    quote:
      "Their attention to detail and creative approach made the entire process seamless. The final result exceeded our expectations.",
    name: "Priya Mehta",
    role: "Interior Design Client",
    project: "Interior Design",
  },
  {
    quote:
      "From concept to execution, the team demonstrated professionalism, creativity and a genuine passion for design.",
    name: "Amit Desai",
    role: "Commercial Client",
    project: "Commercial Project",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  const changeSlide = (direction: number) => {
    setActive(
      (prev) =>
        (prev + direction + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#20211e] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

          {/* Left Content */}
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#d9a66d]" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#d9a66d]">
                Client Experiences
              </span>
            </div>

            <h2 className="max-w-sm font-serif text-4xl leading-[1.15] text-white sm:text-5xl">
              Designed with care.
              <span className="block text-[#d9a66d]">Remembered forever.</span>
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-6 text-white/45">
              A few words from the people who trusted us to shape their spaces.
            </p>

            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={() => changeSlide(-1)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white transition hover:border-[#d9a66d] hover:text-[#d9a66d]"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                onClick={() => changeSlide(1)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center border border-white/15 text-white transition hover:border-[#d9a66d] hover:text-[#d9a66d]"
              >
                <ArrowRight size={16} />
              </button>

              <span className="ml-3 text-xs tabular-nums text-white/40">
                <span className="text-[#d9a66d]">
                  0{active + 1}
                </span>
                {" / 0" + testimonials.length}
              </span>
            </div>
          </div>

          {/* Right Testimonial */}
          <div className="relative border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <Quote
              size={30}
              strokeWidth={1}
              className="mb-6 text-[#d9a66d]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3 }}
              >
                <blockquote className="max-w-2xl font-serif text-2xl leading-[1.45] text-white sm:text-3xl lg:text-[36px]">
                  “{current.quote}”
                </blockquote>

                <div className="mt-9 flex flex-wrap items-center justify-between gap-5 border-t border-white/10 pt-6">
                  <div>
                    <p className="text-sm font-medium text-white">
                      {current.name}
                    </p>
                    <p className="mt-1 text-xs text-white/40">
                      {current.role}
                    </p>
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#d9a66d]">
                    {current.project}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress */}
            <div className="mt-8 flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActive(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                  className={`h-[2px] transition-all duration-300 ${
                    active === index
                      ? "w-10 bg-[#d9a66d]"
                      : "w-5 bg-white/20 hover:bg-white/50"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
