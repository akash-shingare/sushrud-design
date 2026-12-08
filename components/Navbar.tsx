
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Menu,
  X,
  MoveUpRight,
} from "lucide-react";

const links = [
  { name: "Studio", href: "/studio" },
  { name: "Services", href: "/services" },
  { name: "PMC", href: "/pmc" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const pathname = usePathname();

  // Automatically detect active page
  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu using Escape key
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Close mobile menu after navigation
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-7 sm:pt-5">
        <motion.nav
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`
            relative mx-auto flex max-w-[1320px]
            items-center justify-between gap-3
            rounded-full px-3 py-2
            transition-all duration-500
            sm:px-5 sm:py-2.5
            md:py-1.5
            ${
              scrolled
                ? "border border-[#d9a66d]/20 bg-[#191a17]/95 shadow-[0_10px_35px_rgba(0,0,0,0.2)] backdrop-blur-xl"
                : "border border-white/10 bg-[#191a17]/80 backdrop-blur-md"
            }
          `}
        >

          {/* BRAND LOGO */}
          <Link
            href="/"
            onClick={closeMenu}
            aria-label="Sushrud Architecture Studio home"
            className="group flex shrink-0 items-center gap-2.5"
          >
            {/* LOGO MARK */}
            <div
              className="
                relative flex h-10 w-10
                shrink-0 items-center justify-center
                overflow-hidden rounded-xl
                bg-[#d9a66d]
                shadow-[0_3px_12px_rgba(0,0,0,0.18)]
                transition-all duration-500
                group-hover:rounded-2xl
                group-hover:bg-[#b99a73]
                sm:h-11 sm:w-11
              "
            >
              <span
                className="
                  relative z-10
                  font-serif text-[27px]
                  font-medium text-[#191a17]
                "
              >
                S
              </span>

              <div
                className="
                  absolute inset-0
                  bg-gradient-to-tr
                  from-transparent via-white/10 to-white/30
                "
              />
            </div>

            {/* BRAND NAME */}
            <div className="flex flex-col">
              <span
                className="
                  text-[14px] font-semibold
                  leading-tight tracking-[0.15em]
                  text-white sm:text-[16px]
                "
              >
                SUSHRUD
              </span>

              <span
                className="
                  mt-1 text-[7px] font-medium
                  uppercase tracking-[0.19em]
                  text-white/45 sm:text-[8px]
                "
              >
                Architecture & Design
              </span>
            </div>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div
            className="
              hidden items-center gap-1
              rounded-full border border-white/10
              bg-white/[0.05] p-1.5
              backdrop-blur-md md:flex
            "
          >
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  aria-current={active ? "page" : undefined}
                  className={`
                    relative flex items-center justify-center
                    rounded-full px-4 py-2.5
                    text-[11px] font-medium leading-none
                    tracking-[0.02em]
                    transition-colors duration-300
                    lg:px-4 lg:text-[11px]
                    ${
                      active
                        ? "text-[#191a17]"
                        : "text-white/65 hover:text-[#d9a66d]"
                    }
                  `}
                >
                  {active && (
                    <motion.span
                      layoutId="activeNav"
                      className="
                        absolute inset-0 rounded-full
                        bg-[#d9a66d]
                        shadow-[0_2px_8px_rgba(0,0,0,0.12)]
                      "
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* RIGHT CTA */}
          <Link
            href="/contact"
            onClick={closeMenu}
            className="
              group hidden shrink-0
              items-center gap-3
              rounded-full bg-[#d9a66d]
              py-1.5 pl-5 pr-2
              text-[11px] font-semibold
              text-[#191a17]
              shadow-[0_4px_15px_rgba(0,0,0,0.15)]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#b99a73]
              sm:flex sm:text-[12px]
            "
          >
            <span>Start a Project</span>

            <span
              className="
                flex h-8 w-8 items-center justify-center
                rounded-full bg-[#191a17]/10
                transition-all duration-300
                group-hover:rotate-45
                group-hover:bg-[#191a17]/20
              "
            >
              <ArrowUpRight size={15} />
            </span>
          </Link>

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="
              flex h-10 w-10 shrink-0
              items-center justify-center
              rounded-full bg-[#d9a66d]
              text-[#191a17]
              transition-all duration-300
              hover:bg-[#b99a73]
              md:hidden
            "
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                transition={{ duration: 0.18 }}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </motion.nav>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                mx-auto mt-3 max-w-[1320px]
                overflow-hidden rounded-[24px]
                border border-[#d9a66d]/20
                bg-[#191a17]/[0.97] p-3
                shadow-[0_20px_60px_rgba(0,0,0,0.25)]
                backdrop-blur-2xl
                md:hidden
              "
            >
              {/* MOBILE LINKS */}
              <div className="flex flex-col gap-1">
                {links.map((link, index) => {
                  const active = isActive(link.href);

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: index * 0.055,
                        duration: 0.3,
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={closeMenu}
                        aria-current={active ? "page" : undefined}
                        className={`
                          group flex items-center
                          justify-between rounded-xl
                          px-4 py-3.5
                          transition-all duration-300
                          ${
                            active
                              ? "bg-[#d9a66d]/10"
                              : "hover:bg-[#d9a66d]/[0.07]"
                          }
                        `}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className="
                              text-[9px] font-medium
                              tracking-widest text-[#d9a66d]/70
                            "
                          >
                            0{index + 1}
                          </span>

                          <span
                            className={`
                              text-[13px] font-medium
                              transition-colors
                              ${
                                active
                                  ? "text-[#d9a66d]"
                                  : "text-white/75 group-hover:text-[#d9a66d]"
                              }
                            `}
                          >
                            {link.name}
                          </span>
                        </span>

                        <MoveUpRight
                          size={16}
                          className="
                            text-white/35
                            transition-all duration-300
                            group-hover:-translate-y-0.5
                            group-hover:translate-x-0.5
                            group-hover:text-[#d9a66d]
                          "
                        />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* MOBILE CTA */}
              <div className="mt-3 border-t border-white/10 pt-3">
                <Link
                  href="/contact"
                  onClick={closeMenu}
                  className="
                    flex w-full items-center
                    justify-between rounded-full
                    bg-[#d9a66d] px-5 py-3
                    text-[12px] font-semibold
                    text-[#191a17]
                    transition-all duration-300
                    hover:bg-[#b99a73]
                  "
                >
                  Start a Project

                  <span
                    className="
                      flex h-7 w-7 items-center justify-center
                      rounded-full bg-[#191a17]/10
                    "
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </Link>
              </div>

              {/* MOBILE FOOTER */}
              <div
                className="
                  px-2 pb-1 pt-4
                  text-center text-[8px]
                  tracking-[0.17em] text-white/35
                "
              >
                SUSHRUD ARCHITECTURE STUDIO
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
