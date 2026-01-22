"use client";

import Logo from "@/presentation/components/shared/logo/logo";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  type Variants,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

const nav = [
  { href: "/#produit", label: "Produit" },
  { href: "/contact", label: "Contact" },
];

export default function HeaderV2() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > prev && latest > 80) setHidden(true);
    else setHidden(false);

    setScrolled(latest > 20);
  });

  const headerVariants: Variants = {
    initial: { y: -16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.2, ease: "easeOut" },
    },
    hidden: {
      y: -96,
      opacity: 0,
      transition: { duration: 0.2, ease: "easeIn" },
    },
  };

  return (
    <>
      {/* HEADER */}
      <motion.header
        variants={headerVariants}
        initial={mounted ? "initial" : "visible"}
        animate={mounted && hidden ? "hidden" : "visible"}
        className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-sm"
      >
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          {/* Logo + Badge */}
          <Link href="/" className="flex items-center gap-3 group">
            <Logo />
            <span className="px-2.5 py-0.5 rounded-full bg-[#03C975]/10 border border-[#03C975]/20 text-[#03C975] text-xs font-bold tracking-wide group-hover:bg-[#03C975]/20 transition-colors">
              BÊTA
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-semibold text-gray-700 hover:text-[#03C975] transition-colors"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#03C975] text-black font-bold overflow-hidden transition-transform hover:scale-105"
            >
              <span className="relative z-10">Rejoindre la bêta</span>
              <svg
                className="relative z-10 w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden relative z-50 p-2 rounded-lg border-2 border-gray-200 bg-white hover:border-[#03C975] transition-colors"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="md:hidden fixed inset-0 z-30 bg-white/98 backdrop-blur-lg"
          onClick={() => setOpen(false)}
        >
          <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-6">
            {nav.map((item, index) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={item.href}
                  className="text-3xl font-black text-gray-900 hover:text-[#03C975] transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: nav.length * 0.1 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#03C975] text-black font-bold text-lg"
                onClick={() => setOpen(false)}
              >
                Rejoindre la bêta
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      )}
    </>
  );
}
