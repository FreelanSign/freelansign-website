"use client";

import { motion, useReducedMotion, type Transition, type Variants } from "framer-motion";
import Link from "next/link";

const EASE_SOFT: Transition["ease"] = [0.16, 0.5, 0.3, 0.5];

interface BetaAdvantage {
  icon: string;
  title: string;
  description: string;
}

const advantages: BetaAdvantage[] = [
  {
    icon: "🎁",
    title: "Accès gratuit pendant la bêta",
    description: "Testez toutes les fonctionnalités sans engagement ni carte bancaire.",
  },
  {
    icon: "🚀",
    title: "Faites partie des pionniers",
    description: "Soyez parmi les premiers freelances à simplifier votre administratif.",
  },
  {
    icon: "💬",
    title: "Influencez le produit",
    description: "Vos retours façonnent directement les futures fonctionnalités.",
  },
];

export default function BetaSection() {
  const prefersReduced = useReducedMotion();
  const placesLeft = 30; // À connecter au contexte plus tard

  const sectionVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.5,
            ease: EASE_SOFT,
            when: "beforeChildren",
            staggerChildren: 0.1,
          },
        },
      };

  const itemVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 30 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_SOFT },
        },
      };

  const cardVariants: Variants = prefersReduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: { opacity: 0, y: 40, scale: 0.96 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.5, ease: EASE_SOFT },
        },
      };

  return (
    <motion.section
      id="beta"
      className="mx-auto max-w-7xl px-6 py-20 md:py-28"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.header className="text-center max-w-3xl mx-auto mb-16" variants={itemVariants}>
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white text-sm font-semibold mb-6">
          <span className="animate-pulse">●</span>
          Bêta ouverte — Places limitées
        </span>
        <h2 className="text-3xl md:text-5xl font-bold leading-tight">
          Rejoignez la <span className="text-brand">bêta gratuite</span>
        </h2>
        <p className="mt-4 text-lg opacity-80 leading-relaxed">
          Nous ouvrons FreelanSign à un groupe sélectionné de freelances.
          <br className="hidden sm:block" />
          Faites partie des premiers à découvrir notre solution.
        </p>
      </motion.header>

      <motion.div
        className="grid gap-6 md:grid-cols-3 mb-12"
        variants={sectionVariants}
      >
        {advantages.map((advantage, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            className="relative rounded-2xl border-2 border-gray-100 bg-white p-6 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-200"
          >
            <div className="text-3xl mb-4">{advantage.icon}</div>
            <h3 className="font-bold text-lg text-gray-900 mb-2">{advantage.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{advantage.description}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Places Counter */}
      <motion.div
        variants={itemVariants}
        className="max-w-xl mx-auto rounded-3xl border-2 border-[var(--brand)]/20 bg-gradient-to-br from-white to-[color-mix(in_oklab,var(--brand),white_95%)] p-8 text-center shadow-xl"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="text-5xl font-extrabold text-brand">{placesLeft}</span>
          <div className="text-left">
            <span className="block text-lg font-semibold text-gray-900">places restantes</span>
            <span className="text-sm text-gray-500">sur 30 disponibles</span>
          </div>
        </div>

        <div className="w-full bg-gray-200 rounded-full h-3 mb-6 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] rounded-full transition-all duration-500"
            style={{ width: `${(placesLeft / 30) * 100}%` }}
          />
        </div>

        <Link
          href="/contact"
          className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-4 text-white text-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-150"
        >
          Rejoindre la bêta maintenant
          <span className="group-hover:translate-x-1 transition-transform duration-150">→</span>
        </Link>

        <p className="mt-4 text-sm opacity-60">
          Aucune carte bancaire requise · Accès complet gratuit
        </p>
      </motion.div>
    </motion.section>
  );
}
