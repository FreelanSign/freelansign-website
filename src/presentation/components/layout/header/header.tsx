"use client";
import Link from "next/link";
import { useState } from "react";
import Logo from "@/presentation/components/shared/logo/logo";

const nav = [
  { href: "#features", label: "Produit" },
  { href: "#pricing", label: "Tarifs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/80 bg-white/95 border-b border-gray-200 shadow-sm">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-8">
          {nav.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className="font-medium hover:text-accent transition-colors"
            >
              {i.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] px-5 py-2.5 text-white font-semibold shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            Accès anticipé
            <span>→</span>
          </Link>
        </nav>
        <button
          className="md:hidden rounded-lg border-2 border-gray-200 px-3 py-2 hover:border-accent transition-colors"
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
      </div>
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white/98 backdrop-blur">
          <div className="px-6 py-4 space-y-4">
            {nav.map((i) => (
              <Link
                key={i.href}
                href={i.href}
                className="block font-medium hover:text-accent transition-colors"
                onClick={() => setOpen(false)}
              >
                {i.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] px-5 py-2.5 text-white font-semibold"
              onClick={() => setOpen(false)}
            >
              Accès anticipé
              <span>→</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
