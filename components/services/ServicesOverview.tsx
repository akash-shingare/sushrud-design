
"use client";

import { motion } from "motion/react";
import {
  ClipboardCheck,
  DraftingCompass,
  FileCheck2,
} from "lucide-react";

import ServiceCard from "./ServiceCard";
import type { Service } from "./ServiceCard";

const services: Service[] = [
  {
    id: "01",
    title: "Evaluation",
    description:
      "Our evaluation process ensures that every project starts on a solid foundation. We conduct thorough site assessments, analyze project feasibility, identify potential risks, and provide detailed cost estimates. This meticulous approach guarantees informed decision-making and successful project execution.",
    icon: ClipboardCheck,
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Site Assessment",
      "Project Feasibility",
      "Risk Analysis",
      "Cost Estimation",
    ],
  },
  {
    id: "02",
    title: "Design Studio",
    description:
      "Our Design Studio transforms your vision into reality. We offer innovative architectural designs, customized interior solutions, 3D modeling, and comprehensive planning services. Our creative team collaborates closely with clients to ensure every detail reflects their unique style and functional needs.",
    icon: DraftingCompass,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Architectural Design",
      "Interior Solutions",
      "3D Modeling",
      "Space Planning",
    ],
  },
  {
    id: "03",
    title: "Liaisoning",
    description:
      "Our Liaisoning services streamline the regulatory process for your project. We handle all governmental approvals, coordinate with local authorities, manage documentation, and ensure compliance with legal standards. This efficient approach minimizes delays and facilitates smooth project progression.",
    icon: FileCheck2,
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    features: [
      "Government Approvals",
      "Authority Coordination",
      "Documentation",
      "Regulatory Compliance",
    ],
  },
];

export default function ServicesOverview() {
  return (
    <section
      id="our-services"
      className="bg-[#f5f2ec] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 grid gap-8 lg:grid-cols-2 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#ad8050]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#ad8050]">
                Our Services
              </span>
            </div>

            <h2 className="max-w-xl text-4xl font-light leading-tight tracking-tight text-[#191a17] sm:text-5xl md:text-6xl">
              Expertise for
              <br />
              <span className="font-serif italic text-[#ad8050]">
                every stage.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:justify-self-end"
          >
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#ad8050]">
              We offer expert services
            </p>

            <p className="max-w-lg text-sm leading-8 text-[#191a17]/65">
              We bring together careful evaluation, creative thinking, and
              professional coordination to support your project from its
              earliest ideas through the essential approval stages.
            </p>
          </motion.div>
        </div>

        <div className="grid gap-7 lg:grid-cols-3">
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
