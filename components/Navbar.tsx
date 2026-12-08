"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Menu,
  X,
  MoveUpRight,
} from "lucide-react";

const links = [
  { name: "Studio", href: "#studio" },
  { name: "Projects", href: "#projects" },
  { name: "Approach", href: "#approach" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Studio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    handleScroll();

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenu = (name?: string) => {
    setMenuOpen(false);
    if (name) setActiveLink(name);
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
          className="
            relative mx-auto flex max-w-[1320px]
            items-center justify-between
            gap-3
            px-3 py-2
            transition-all duration-500
            sm:px-5 sm:py-2.5
            md:py-1.5
          "
        >
          {/* BRAND LOGO */}
          <a
            href="/"
            onClick={() => closeMenu("Studio")}
            aria-label="Sushrud Architecture Studio home"
            className="
              group flex shrink-0 items-center gap-2.5
            "
          >

            {/* LOGO MARK */}
            <div className="
              relative flex h-10 w-10
              shrink-0 items-center justify-center
              overflow-hidden rounded-xl
              bg-[#252720]
              shadow-[0_3px_12px_rgba(0,0,0,0.12)]
              transition-all duration-500
              group-hover:rounded-2xl
              group-hover:bg-[#00A67E]
              sm:h-11 sm:w-11
            ">
              <span className="
                font-serif text-[27px]
                font-medium text-white
              ">
                S
              </span>

              <div className="
                absolute inset-0
                bg-gradient-to-tr
                from-transparent via-white/10 to-white/20
              " />
            </div>

            {/* BRAND NAME */}
            <div className="flex flex-col">

              <span className="
                text-[14px] font-semibold
                leading-tight tracking-[0.15em]
                text-[#252720]
                sm:text-[16px]
              ">
                SUSHRUD
              </span>

              <span className="
                mt-1 text-[7px] font-medium
                uppercase tracking-[0.19em]
                text-[#252720]/55
                sm:text-[8px]
              ">
                Architecture & Design
              </span>

            </div>
          </a>


          {/* DESKTOP NAVIGATION */}
          <div className="
            hidden items-center gap-1
            rounded-full border border-black/[0.06]
            bg-[#252720]/[0.20] p-1.5
            backdrop-blur-md
            md:flex
          ">

            {links.map((link) => {
              const isActive = activeLink === link.name;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setActiveLink(link.name)}
                  className={`
                    relative flex items-center justify-center
                    rounded-full px-4 py-2.5
                    text-[11px] font-medium leading-none
                    tracking-[0.02em]
                    transition-colors duration-300
                    lg:px-5 lg:text-[12px]
                    ${isActive
                      ? "text-[#252720]"
                      : "text-black hover:text-[#252720]"
                    }
                  `}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNav"
                      className="
                        absolute inset-0 rounded-full
                        bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]
                      "
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}

          </div>


          {/* RIGHT CTA */}
          <a
            href="#contact"
            onClick={() => setActiveLink("Contact")}
            className="
              group hidden shrink-0
              items-center gap-3
              rounded-full bg-[#252720]
              py-1.5 pl-5 pr-2
              text-[11px] font-medium
              text-white
              shadow-[0_4px_15px_rgba(0,0,0,0.10)]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-[#00A67E]
              sm:flex sm:text-[12px]
            "
          >
            <span>Start a Project</span>

            <span className="
              flex h-8 w-8 items-center justify-center
              rounded-full bg-white/10
              transition-all duration-300
              group-hover:rotate-45
              group-hover:bg-white/20
            ">
              <ArrowUpRight size={15} />
            </span>
          </a>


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
              rounded-full bg-[#252720]
              text-white
              transition-all duration-300
              hover:bg-[#00A67E]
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
                border border-black/[0.06]
                bg-white/95 p-3
                shadow-[0_20px_60px_rgba(0,0,0,0.15)]
                backdrop-blur-2xl
                md:hidden
              "
            >

              {/* MOBILE LINKS */}
              <div className="flex flex-col gap-1">

                {links.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => closeMenu(link.name)}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: index * 0.055,
                      duration: 0.3,
                    }}
                    className="
                      group flex items-center
                      justify-between rounded-xl
                      px-4 py-3.5
                      transition-all duration-300
                      hover:bg-[#00A67E]/[0.07]
                    "
                  >

                    <span className="
                      flex items-center gap-3
                    ">
                      <span className="
                        text-[9px] font-medium
                        tracking-widest text-[#00A67E]/70
                      ">
                        0{index + 1}
                      </span>

                      <span className="
                        text-[13px] font-medium
                        text-[#252720]/80
                        transition-colors
                        group-hover:text-[#00A67E]
                      ">
                        {link.name}
                      </span>
                    </span>

                    <MoveUpRight
                      size={16}
                      className="
                        text-[#252720]/35
                        transition-all duration-300
                        group-hover:-translate-y-0.5
                        group-hover:translate-x-0.5
                        group-hover:text-[#00A67E]
                      "
                    />

                  </motion.a>
                ))}

              </div>


              {/* MOBILE CTA */}
              <div className="
                mt-3 border-t border-black/[0.07]
                pt-3
              ">
                <a
                  href="#contact"
                  onClick={() => closeMenu("Contact")}
                  className="
                    flex w-full items-center
                    justify-between rounded-full
                    bg-[#252720] px-5 py-3
                    text-[12px] font-medium
                    text-white transition-all
                    duration-300 hover:bg-[#00A67E]
                  "
                >
                  Start a Project

                  <span className="
                    flex h-7 w-7 items-center justify-center
                    rounded-full bg-white/10
                  ">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>

              {/* MOBILE FOOTER */}
              <div className="
                px-2 pb-1 pt-4
                text-center
                text-[8px] tracking-[0.17em]
                text-[#252720]/40
              ">
                SUSHRUD ARCHITECTURE STUDIO
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </header>
    </>
  );
}