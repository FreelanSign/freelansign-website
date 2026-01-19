"use client";

import { motion, useReducedMotion, type Transition, type Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import accountCreationImg from "./assets/account-creation.png";
import profileSetupImg from "./assets/profile-setup.png";
import quoteCreationImg from "./assets/quote-creation.png";
import quoteDownloadImg from "./assets/quote-download.png";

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
      "Export PDF professionnel"
    ],
    mockupType: "quote-final",
  },
];

function ProductMockup({ type }: { type: ProductStep["mockupType"] }) {
  const mockupConfig = {
    register: {
      image: accountCreationImg,
      alt: "Interface de création de compte FreelanSign",
      color: "from-[var(--brand)]/10 to-transparent",
    },
    account: {
      image: profileSetupImg,
      alt: "Configuration du profil professionnel",
      color: "from-[var(--accent)]/10 to-transparent",
    },
    "quote-create": {
      image: quoteCreationImg,
      alt: "Interface de création de devis",
      color: "from-[var(--brand)]/10 to-transparent",
    },
    "quote-final": {
      image: quoteDownloadImg,
      alt: "Finalisation et export du devis",
      color: "from-[var(--success)]/10 to-transparent",
    },
  };

  const config = mockupConfig[type];

  return (
    <div className={`relative rounded-2xl bg-linear-to-br ${config.color} border border-gray-100 shadow-2xl overflow-hidden group`}>
      {/* Browser chrome mockup */}
      <div className="flex items-center gap-2 px-4 py-3 bg-white/80 backdrop-blur-sm border-b border-gray-100">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-gray-50 rounded-md px-3 py-1 text-[10px] text-gray-400 font-medium text-center">
            app.freelansign.fr
          </div>
        </div>
      </div>

      {/* Content area */}
      <div className="relative aspect-16/10 overflow-hidden">
        <Image
          src={config.image}
          alt={config.alt}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
          placeholder="blur"
          priority={type === "register"}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent pointer-events-none" />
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
        id="produit"
        className="mx-auto max-w-7xl px-6 py-20 md:py-28 text-center"
        variants={sectionVariants}
        initial="hidden"
        animate="visible"
      >
        {/* <motion.div variants={itemVariants}>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-linear-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white text-sm font-semibold mb-6">
            <span className="animate-pulse">●</span>
            Bêta ouverte
          </span>
        </motion.div> */}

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

        {/* <motion.div variants={itemVariants}>
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-4 text-white text-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-150"
          >
            Rejoindre la bêta gratuite
            <span className="group-hover:translate-x-1 transition-transform duration-150">→</span>
          </Link>
        </motion.div> */}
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
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-linear-to-r from-[var(--brand)] to-[var(--accent)] text-white text-lg font-bold">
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

            <motion.div
              variants={itemVariants}
              className={index % 2 === 1 ? "md:order-1" : ""}
            >
              <ProductMockup type={step.mockupType} />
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
          className="rounded-3xl border-2 border-gray-100 bg-linear-to-br from-white to-[color-mix(in_oklab,var(--brand),white_95%)] p-12 text-center shadow-xl"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-linear-to-r from-[var(--accent)]/10 to-[var(--brand)]/10 text-[var(--accent)] text-sm font-semibold mb-6">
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
            className="group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-4 text-white text-lg font-bold shadow-lg hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 transition-all duration-150"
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
