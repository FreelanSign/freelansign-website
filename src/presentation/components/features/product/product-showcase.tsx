"use client";

import { motion, useReducedMotion, type Transition, type Variants } from "framer-motion";
import Link from "next/link";

const EASE_SOFT: Transition["ease"] = [0.16, 0.5, 0.3, 0.5];

interface ProductStep {
  step: number;
  title: string;
  description: string;
  features: string[];
  mockupType: "register" | "account" | "quote-create" | "quote-final";
}

const steps: ProductStep[] = [
  {
    step: 1,
    title: "Inscription rapide",
    description: "Créez votre compte en quelques secondes. Email, mot de passe, c'est parti.",
    features: [
      "Inscription en moins de 30 secondes",
      "Aucune carte bancaire requise",
      "Configuration guidée",
    ],
    mockupType: "register",
  },
  {
    step: 2,
    title: "Configuration de votre profil",
    description: "Personnalisez votre identité professionnelle : logo, coordonnées, mentions légales.",
    features: [
      "Import de votre logo",
      "Informations légales pré-remplies",
      "Modèles de CGV inclus",
    ],
    mockupType: "account",
  },
  {
    step: 3,
    title: "Création de vos devis",
    description: "Interface intuitive pour créer des devis professionnels conformes à la réglementation française.",
    features: [
      "Champs intelligents",
      "Calculs automatiques (TVA, totaux)",
      "Sections personnalisables",
    ],
    mockupType: "quote-create",
  },
  {
    step: 4,
    title: "Envoi et signature",
    description: "Exportez en PDF ou envoyez directement à vos clients pour signature électronique.",
    features: [
      "Export PDF professionnel",
      "Signature électronique eIDAS-ready",
      "Suivi des statuts en temps réel",
    ],
    mockupType: "quote-final",
  },
];

function MockupPlaceholder({ type }: { type: ProductStep["mockupType"] }) {
  const mockupConfig = {
    register: {
      title: "Créer un compte",
      color: "from-[var(--brand)]/20 to-[var(--brand)]/5",
      icon: "👤",
    },
    account: {
      title: "Mon profil",
      color: "from-[var(--accent)]/20 to-[var(--accent)]/5",
      icon: "⚙️",
    },
    "quote-create": {
      title: "Nouveau devis",
      color: "from-[var(--brand)]/20 to-[var(--accent)]/5",
      icon: "📝",
    },
    "quote-final": {
      title: "Devis finalisé",
      color: "from-[var(--success)]/20 to-[var(--success)]/5",
      icon: "✅",
    },
  };

  const config = mockupConfig[type];

  return (
    <div className={`relative rounded-2xl bg-gradient-to-br ${config.color} border-2 border-gray-100 shadow-lg overflow-hidden`}>
      {/* Browser chrome mockup */}
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-100/80 border-b border-gray-200">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-white rounded-md px-3 py-1.5 text-sm text-gray-500 text-center">
            app.freelansign.fr
          </div>
        </div>
      </div>

      {/* Content area placeholder */}
      <div className="p-8 min-h-[280px] flex flex-col items-center justify-center text-center">
        <span className="text-5xl mb-4">{config.icon}</span>
        <h4 className="font-bold text-lg text-gray-800 mb-2">{config.title}</h4>
        <p className="text-sm text-gray-500 max-w-xs">
          Capture d&apos;écran à venir
        </p>
        <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 text-xs text-gray-500 border border-gray-200">
          <span className="animate-pulse">●</span>
          Bientôt disponible
        </div>
      </div>
    </div>
  );
}

export default function ProductShowcase() {
  const prefersReduced = useReducedMotion();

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
            staggerChildren: 0.15,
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

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <motion.section
        className="mx-auto max-w-7xl px-6 py-20 md:py-28 text-center"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white text-sm font-semibold mb-6">
            <span className="animate-pulse">●</span>
            Bêta ouverte
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
        >
          Comment fonctionne <span className="text-brand">FreelanSign</span> ?
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl opacity-80 max-w-3xl mx-auto mb-10"
        >
          De l&apos;inscription à l&apos;envoi de vos devis, découvrez une solution
          conçue pour les freelances qui veulent gagner du temps.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-4 text-white text-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-150"
          >
            Rejoindre la bêta gratuite
            <span className="group-hover:translate-x-1 transition-transform duration-150">→</span>
          </Link>
        </motion.div>
      </motion.section>

      {/* Steps section */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        {steps.map((step, index) => (
          <motion.div
            key={step.step}
            className={`grid gap-12 md:grid-cols-2 items-center py-16 ${
              index !== steps.length - 1 ? "border-b border-gray-100" : ""
            }`}
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* Text content - alternate sides */}
            <motion.div
              variants={itemVariants}
              className={index % 2 === 1 ? "md:order-2" : ""}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] text-white text-lg font-bold">
                  {step.step}
                </span>
                <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                  Étape {step.step}
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                {step.title}
              </h2>

              <p className="text-lg opacity-80 mb-6 leading-relaxed">
                {step.description}
              </p>

              <ul className="space-y-3">
                {step.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <svg className="w-5 h-5 mt-0.5 text-success flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Mockup */}
            <motion.div
              variants={itemVariants}
              className={index % 2 === 1 ? "md:order-1" : ""}
            >
              <MockupPlaceholder type={step.mockupType} />
            </motion.div>
          </motion.div>
        ))}
      </section>

      {/* CTA section */}
      <motion.section
        className="mx-auto max-w-4xl px-6 pb-20"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div
          variants={itemVariants}
          className="rounded-3xl border-2 border-gray-100 bg-gradient-to-br from-white to-[color-mix(in_oklab,var(--brand),white_95%)] p-12 text-center shadow-xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)]/10 to-[var(--brand)]/10 text-[var(--accent)] text-sm font-semibold mb-6">
            <span className="animate-pulse">●</span>
            30 places disponibles
          </span>

          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à <span className="text-brand">simplifier</span> votre quotidien ?
          </h2>

          <p className="text-lg opacity-80 max-w-xl mx-auto mb-8">
            Rejoignez la bêta gratuite et faites partie des premiers freelances à découvrir FreelanSign.
          </p>

          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-4 text-white text-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-150"
          >
            Rejoindre la bêta maintenant
            <span className="group-hover:translate-x-1 transition-transform duration-150">→</span>
          </Link>

          <p className="mt-6 text-sm opacity-60">
            Aucune carte bancaire requise · Accès complet gratuit
          </p>
        </motion.div>
      </motion.section>
    </div>
  );
}
