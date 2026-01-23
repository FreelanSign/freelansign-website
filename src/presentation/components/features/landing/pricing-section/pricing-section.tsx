"use client";

import Link from "next/link";
import {
  motion,
  type Variants,
  type Transition,
  useReducedMotion,
} from "framer-motion";

const EASE_SOFT: Transition["ease"] = [0.16, 0.5, 0.3, 0.5];

function Plan({
  name,
  price,
  children,
  featured = false,
  variants,
}: {
  name: string;
  price: string;
  children: React.ReactNode;
  featured?: boolean;
  variants?: Variants;
}) {
  return (
    <motion.div
      variants={variants}
      whileHover="whileHover"
      className={`rounded-3xl p-8 flex flex-col relative transition-all duration-100 ${
        featured
          ? "bg-[var(--accent)] text-white shadow-2xl"
          : "bg-white border-2 border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200"
      }`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-accent px-4 py-1 rounded-full text-sm font-bold shadow">
          Recommandé
        </div>
      )}
      <h3
        className={`font-bold text-xl ${
          featured ? "text-white" : "text-gray-900"
        }`}
      >
        {name}
      </h3>
      <div className="mt-3 text-5xl font-extrabold">
        {price} <span className="text-lg font-normal opacity-80">/mois</span>
      </div>
      <ul className="mt-6 space-y-3 flex-1">{children}</ul>
      <Link
        href="/contact"
        className={`mt-8 inline-flex justify-center items-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
          featured
            ? "bg-white text-accent hover:bg-gray-50 shadow-lg"
            : "bg-brand text-white hover:bg-opacity-90"
        }`}
      >
        Accès anticipé
        <span>→</span>
      </Link>
    </motion.div>
  );
}

function Feature({
  children,
  featured = false,
}: {
  children: React.ReactNode;
  featured?: boolean;
}) {
  return (
    <li
      className={`flex items-start gap-2 ${
        featured ? "text-white" : "text-gray-700"
      }`}
    >
      <svg
        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
          featured ? "text-white" : "text-success"
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
      <span>{children}</span>
    </li>
  );
}

export default function PricingSection() {
  const prefersReduced = useReducedMotion();

  const sectionVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.1,
            ease: EASE_SOFT,
            when: "beforeChildren",
            staggerChildren: 0.02,
          },
        },
      };

  const headerVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.1,
            ease: EASE_SOFT,
          },
        },
      };

  const gridVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.02,
          },
        },
      };

  const planVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 60, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: {
            duration: 0.1,
            ease: EASE_SOFT,
          },
        },
        whileHover: {
          y: -4,
          scale: 1.02,
          transition: {
            duration: 0.1,
            ease: EASE_SOFT,
          },
        },
      };

  return (
    <motion.section
      id="pricing"
      className="mx-auto max-w-7xl px-6 py-20 bg-gradient-to-b from-transparent to-[var(--paper)]"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.header
        className="text-center max-w-2xl mx-auto mb-12"
        variants={headerVariants}
      >
        <h2 className="text-3xl md:text-5xl font-bold">
          Tarifs simples, <span className="text-accent">transparents</span>
        </h2>
        <p className="mt-4 text-lg opacity-80">
          Commence gratuitement. Passe en Pro dès que tu veux accélérer.
        </p>
      </motion.header>
      <motion.div
        className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto items-center"
        variants={gridVariants}
      >
        <Plan name="Gratuit" price="0€" variants={planVariants}>
          <Feature>Devis illimités</Feature>
          <Feature>Export PDF propre</Feature>
          <Feature>1 modèle de devis</Feature>
        </Plan>
        <Plan name="Pro" price="15€" featured variants={planVariants}>
          <Feature featured>Signatures eIDAS‑ready</Feature>
          <Feature featured>Relances automatiques</Feature>
          <Feature featured>Modèles multiples + branding</Feature>
          <Feature featured>Support prioritaire</Feature>
        </Plan>
      </motion.div>
    </motion.section>
  );
}
