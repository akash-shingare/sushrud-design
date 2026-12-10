"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowUp, MapPin, Mail, Phone } from "lucide-react";
import { FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";
import Image from "next/image";

// TODO: replace the placeholder phone, address and social URLs below with the real ones.
const CONTACT = {
  email: "sushrud_design@sushrud.in",
  phoneHref: "tel:+9177100 30892",
  phoneLabel: "+91 77100 30892",
  address: "Office F7, Palkhi Aura, Dattapada Road, Borivali East Mumbai-400066, India.",
};

const socialLinks = [
  { name: "Instagram", icon: FaInstagram, href: "https://instagram.com" },
  { name: "LinkedIn", icon: FaLinkedin, href: "https://linkedin.com" },
  { name: "Facebook", icon: FaFacebook, href: "https://facebook.com" },
];

const footerLinks = {
  explore: [
    { name: "Home", href: "#home" },
    { name: "Studio", href: "#studio" },
    { name: "Projects", href: "#projects" },
    { name: "Our Services", href: "#services" },
    { name: "Our Approach", href: "#approach" },
  ],
  services: [
    "Architecture",
    "Interior Design",
    "Landscape Design",
    "Urban Planning",
    "Consultation",
  ],
};

export default function Footer() {
  // Hydration-safe copyright year
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-[#191a17] text-white"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#d9903d]/10 blur-[140px]" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-b border-white/15 py-20 sm:py-24 lg:py-28"
        >
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#d9a66d]" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#d9a66d]">
                  Have a Project in Mind?
                </span>
              </div>

              <h2 className="font-serif text-5xl leading-tight sm:text-6xl lg:text-7xl">
                Let&apos;s Build
                <br />
                <span className="text-[#b99a73]">Something Timeless.</span>
              </h2>
            </div>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group flex w-fit items-center gap-5 border border-white/25 px-7 py-5 text-xs uppercase tracking-[0.15em] transition-all hover:border-[#d9a66d] hover:bg-[#d9a66d] hover:text-[#191a17]"
            >
              Start a Conversation
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>
          </div>
        </motion.div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
          {/* Brand */}
          <div>
            {/*
              next/image with `fill` needs a positioned parent with an explicit
              size, otherwise it collapses to 0x0 and the logo never shows.
            */}
            <div className="relative h-44 w-44 sm:h-48 sm:w-48">
              <Image
                src="/Sushrud_Logo_Vertical.svg"
                alt="Sushrud Design - Architectural & Interior Design"
                fill
                sizes="(max-width: 640px) 176px, 192px"
                className="object-contain object-left"
                unoptimized
              />
            </div>

            <p className="mt-7 max-w-xs text-sm leading-7 text-white/45">
              Creating meaningful spaces through thoughtful architecture,
              timeless design and a passion for detail.
            </p>

            <div className="mt-7 flex gap-3">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-10 w-10 items-center justify-center border border-white/15 text-white/60 transition-all hover:border-[#d9a66d] hover:bg-[#d9a66d] hover:text-[#191a17]"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d9a66d]">
              Explore
            </h3>

            <ul className="space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d9a66d]">
              Our Services
            </h3>

            <ul className="space-y-4">
              {footerLinks.services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d9a66d]">
              Get in Touch
            </h3>

            <div className="space-y-6">
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-start gap-4 text-sm text-white/55 transition-colors hover:text-white"
              >
                <Mail size={17} className="mt-0.5 shrink-0 text-[#d9a66d]" />
                {CONTACT.email}
              </a>

              <a
                href={CONTACT.phoneHref}
                className="flex items-start gap-4 text-sm text-white/55 transition-colors hover:text-white"
              >
                <Phone size={17} className="mt-0.5 shrink-0 text-[#d9a66d]" />
                {CONTACT.phoneLabel}
              </a>

              <div className="flex items-start gap-4 text-sm leading-6 text-white/55">
                <MapPin size={17} className="mt-0.5 shrink-0 text-[#d9a66d]" />
                {CONTACT.address}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/15 py-7 sm:flex-row sm:items-center">
          <p className="text-[10px] tracking-wide text-white/35">
            &copy; {year} Sushrud Design OPC Pvt. Ltd. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {/* TODO: point these at real pages once they exist */}
            <a
              href="/privacy-policy"
              className="text-[10px] text-white/40 transition-colors hover:text-white"
            >
              Privacy Policy
            </a>

            <a
              href="/terms"
              className="text-[10px] text-white/40 transition-colors hover:text-white"
            >
              Terms &amp; Conditions
            </a>

            <a
              href="#home"
              aria-label="Back to top"
              onClick={(e) => {
                e.preventDefault();
                const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
              }}
              className="flex h-9 w-9 items-center justify-center border border-white/20 text-white transition-colors hover:border-[#d9a66d] hover:bg-[#d9a66d] hover:text-[#191a17]"
            >
              <ArrowUp size={15} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}