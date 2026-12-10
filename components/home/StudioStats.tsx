"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import {
  UsersRound,
  Star,
  Building2,
  HandHeart,
} from "lucide-react";

const stats = [
  {
    value: 50,
    suffix: "+",
    label: "Our Customers",
    description: "Trusted relationships",
    icon: UsersRound,
  },
  {
    value: 250,
    suffix: "+",
    label: "Happy Clients",
    description: "People we've worked with",
    icon: Star,
  },
  {
    value: 300,
    suffix: "+",
    label: "Accomplished Projects",
    description: "Spaces brought to life",
    icon: Building2,
  },
  {
    value: 15,
    suffix: "+",
    label: "Years of Experience",
    description: "A legacy of design",
    icon: HandHeart,
  },
];

function AnimatedCounter({
  target,
  suffix = "",
}: {
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const motionValue = useMotionValue(0);

  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 70,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      motionValue.set(target);
    }
  }, [isInView, target, motionValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setCount(Math.round(latest));
    });
  }, [springValue]);

  return (
    <span ref={ref} data-target={target}>
      {count}{suffix}
    </span>
  );
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export default function StudioStats() {
  return (
    <section className="relative isolate overflow-hidden bg-[#20211e] py-8 sm:py-5 lg:py-6">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/stats-bg.jpg')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-[#171815]/85" />

      {/* Subtle Gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/40 via-transparent to-black/40" />

      {/* Decorative Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-0 -z-10 h-60 w-60 rounded-full bg-[#d9903d]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 -z-10 h-60 w-60 rounded-full bg-[#d9903d]/10 blur-[100px]" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className={`
                  group relative flex flex-col items-center
                  px-4 py-5 text-center
                  transition-colors duration-500
                  hover:bg-white/[0.04]
                  sm:px-6 lg:py-4
                  ${
                    index !== 0
                      ? "border-t border-white/10 sm:border-t-0"
                      : ""
                  }
                  ${
                    index > 0
                      ? "lg:border-l lg:border-white/10"
                      : ""
                  }
                `}
              >
                {/* Icon */}
                <div className="mb-3.5 flex h-12 w-12 items-center justify-center rounded-xl border border-[#e8a04b]/25 bg-[#e8a04b]/[0.07] text-[#e8a04b] transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-[#e8a04b]/50 group-hover:bg-[#e8a04b]/[0.13]">
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Animated Number */}
                <h3 className="text-3xl font-light tracking-[-0.04em] text-white sm:text-4xl lg:text-[38px]">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                  />
                </h3>

                {/* Accent Line */}
                <div className="my-2.5 h-[2px] w-6 bg-[#e8a04b] transition-all duration-500 group-hover:w-10" />

                {/* Label */}
                <p className="text-xs font-medium tracking-wide text-white/90 sm:text-[13px]">
                  {stat.label}
                </p>

                {/* Description */}
                <p className="mt-1 text-[11px] tracking-wide text-white/45">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}