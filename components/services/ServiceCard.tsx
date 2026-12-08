
"use client";

import type { ElementType } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export type Service = {
  id: string;
  title: string;
  description: string;
  icon: ElementType;
  image: string;
  features: string[];
};

type ServiceCardProps = {
  service: Service;
  index: number;
};

export default function ServiceCard({
  service,
  index,
}: ServiceCardProps) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: index * 0.15,
        ease: "easeOut",
      }}
      className="group overflow-hidden border border-[#191a17]/10 bg-[#f5f2ec]"
    >
      <div className="relative h-[270px] overflow-hidden sm:h-[320px]">
        <motion.img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.7 }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#191a17]/70 via-transparent to-transparent" />

        <span className="absolute left-6 top-6 text-sm font-medium tracking-widest text-white">
          {service.id}
        </span>

        <div className="absolute bottom-6 left-6 flex h-14 w-14 items-center justify-center border border-[#d9a66d]/70 bg-[#191a17]/85 text-[#d9a66d] backdrop-blur-sm">
          <Icon size={25} strokeWidth={1.5} />
        </div>

        <span className="absolute bottom-8 right-6 text-[10px] uppercase tracking-[0.2em] text-white/75">
          Our Services
        </span>
      </div>

      <div className="p-7 sm:p-9">
        <h3 className="text-2xl font-medium tracking-tight text-[#191a17] sm:text-3xl">
          {service.title}
        </h3>

        <p className="mt-5 text-sm leading-8 text-[#191a17]/65">
          {service.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-2">
          {service.features.map((feature) => (
            <span
              key={feature}
              className="border border-[#191a17]/10 px-3 py-2 text-[10px] uppercase tracking-wider text-[#191a17]/65"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="mt-8 border-t border-[#191a17]/10 pt-6">
          <Link
            href="/contact"
            className="group/link inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#191a17] transition hover:text-[#ad8050]"
          >
            Enquire Now
            <ArrowUpRight
              size={17}
              className="text-[#ad8050] transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
