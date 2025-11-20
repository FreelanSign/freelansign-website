"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import Logo from "@/presentation/components/shared/logo/logo";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
  type Transition,
} from "framer-motion";

const nav = [
  { href: "/#features", label: "Produit" },
  { href: "/#pricing", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
];

const EASE_LINEAR: Transition["ease"] = [0, 0, 1, 1];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();


  useEffect(() => {
    setMounted(true);
  }, []);


  useMotionValueEvent(scrollY, "change", (latest) => {
    const prev = scrollY.getPrevious() ?? 0;
    if (latest > prev && latest > 80) setHidden(true);
    else setHidden(false);
  });

  const headerVariants: Variants = {

    initial: { y: -16, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.2, ease: EASE_LINEAR },
    },
    hidden: {
      y: -96,
      opacity: 1,
      transition: { duration: 0.2, ease: EASE_LINEAR },
    },
  };

  return (
    <>
      {/* HEADER  */}
      <motion.header
        variants={headerVariants}
        initial={mounted ? "initial" : "visible"}
        animate={mounted && hidden ? "hidden" : "visible"}
        className="sticky top-0 z-40 border-b border-gray-200 shadow-sm
                   bg-white/100 backdrop-blur supports-[backdrop-filter]:bg-white/100
                   will-change-transform"
      >
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Logo />
          <nav className="hidden md:flex items-center gap-8">
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="font-medium hover:text-[var(--accent)] transition-colors"
              >
                {i.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-transform duration-100"
            >
              Accès anticipé <span>→</span>
            </Link>
          </nav>
        </div>
      </motion.header>

      {/* BOUTON HAMBURGER FIXE (toujours présent) */}
      <button
        className="md:hidden fixed top-[calc(env(safe-area-inset-top,0)+12px)] right-[calc(env(safe-area-inset-right,0)+12px)]
                   z-50 rounded-lg border-2 border-gray-200 bg-white/90 backdrop-blur
                   px-3 py-2 shadow hover:border-[var(--accent)] transition-colors"
        aria-expanded={open}
        aria-label="Ouvrir le menu"
        onClick={() => setOpen((v) => !v)}
      >
        <span className="sr-only">Menu</span>
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* PANNEAU MOBILE FIXE (indépendant du header/scroll) */}
      {open && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="px-6 pt-[72px] pb-6 space-y-4">
            {" "}
            {/* marge top pour ne pas passer sous le bouton */}
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="block font-medium hover:text-[var(--accent)] transition-colors"
                onClick={() => setOpen(false)}
              >
                {i.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r
                         from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)]
                         px-5 py-2.5 text-white font-semibold"
              onClick={() => setOpen(false)}
            >
              Accès anticipé <span>→</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
