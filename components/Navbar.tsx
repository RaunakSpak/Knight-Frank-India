"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { label: "Find a Property", href: "/#search" },
  { label: "Services", href: "/#services" },
  { label: "Experts/Offices", href: "/#why" },
  { label: "Insights", href: "/#insights" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-white/10 bg-obsidian/88 shadow-2xl backdrop-blur-xl" : "bg-transparent"
      }`}
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="luxury-shell flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="Knight Frank India home">
          <span className="grid h-9 w-9 place-items-center border border-champagne/70 text-[11px] font-semibold tracking-[0.32em] text-champagne transition-colors group-hover:bg-champagne group-hover:text-obsidian">
            KF
          </span>
          <span className="hidden text-xs uppercase tracking-[0.28em] text-white/82 sm:block">Knight Frank India</span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-xs uppercase tracking-[0.26em] text-white/66 transition hover:text-champagne">
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href="#contact"
          className="group inline-flex h-10 items-center gap-2 border border-white/18 px-4 text-[11px] uppercase tracking-[0.26em] text-white transition hover:border-champagne hover:text-champagne"
        >
          My Knight Frank
          <span className="h-px w-5 bg-champagne transition-all group-hover:w-8" />
        </a>
      </nav>
    </motion.header>
  );
}
