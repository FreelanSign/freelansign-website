"use client";

import {
  motion,
  type Transition,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import FeatureCard from "./FeaturesCards";

function IconLightning() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path
        d="M12 2l7 4v6c0 5-3.5 9.5-7 10-3.5-.5-7-5-7-10V6l7-4z"
        fill="currentColor"
      />
    </svg>
  );
}
function IconCoins() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <circle cx="8" cy="8" r="4" fill="currentColor" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </svg>
  );
}
function IconFlagFr() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <rect x="0" y="2" width="8" height="20" fill="#0055A4" />
      <rect x="8" y="2" width="8" height="20" fill="#FFFFFF" />
      <rect x="16" y="2" width="8" height="20" fill="#EF4135" />
      <rect
        x="0"
        y="2"
        width="24"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.2"
      />
    </svg>
  );
}
function IconPencil() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path
        d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"
        fill="currentColor"
      />
      <path
        d="M20.71 7.04a1 1 0 0 0 0-1.41L18.37 3.3a1 1 0 0 0-1.41 0l-1.34 1.34 3.75 3.75 1.34-1.35z"
        fill="currentColor"
      />
    </svg>
  );
}
function IconScale() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path
        d="M12 3l6 6h-4c0 3.5 3 5.5 3 8a3 3 0 0 1-6 0c0-2.5 3-4.5 3-8H6l6-6z"
        fill="currentColor"
      />
    </svg>
  );
}

const EASE_SOFT: Transition["ease"] = [0.16, 0.5, 0.3, 0.5];

export default function FeaturesSection() {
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

  const cardVariants: Variants = prefersReduced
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
      id="features"
      className="mx-auto max-w-7xl px-6 py-26 md:py-28 space-y-14"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.header
        className="text-center max-w-3xl mx-auto pb-20"
        variants={headerVariants}
      >
        <h2 className="text-3xl md:text-5xl font-bold">
          Tout pour <span className="text-brand">facturer vite</span> et bien
        </h2>
        <p className="mt-4 text-lg opacity-80 leading-relaxed">
          De l&apos;offre au paiement, sans friction : devis, signature
          eIDAS-ready, factures et relances.
        </p>

        {/* NOUVELLE BOX */}
        <div className="mt-8 max-w-3xl mx-auto">
          <div className="inline-flex w-full flex-col sm:flex-row items-stretch justify-center overflow-hidden rounded-2xl border border-gray-200/80 bg-white/80 px-2 py-2 shadow-sm shadow-black/5 backdrop-blur-sm">
            {/* Item 1 */}
            <div className="flex flex-1 items-center gap-2 px-4 py-2 text-sm font-medium text-gray-800 sm:border-r sm:border-gray-200/80">
              <span className="inline-flex overflow-hidden rounded-[3px] ring-1 ring-black/5">
                <span className="block h-3 w-2 bg-[#0055A4]" />
                <span className="block h-3 w-2 bg-white" />
                <span className="block h-3 w-2 bg-[#EF4135]" />
              </span>
              <span className="truncate">Made in France</span>
            </div>

            {/* Item 2 */}
            <div className="flex flex-1 items-center gap-2 px-4 py-2 text-sm font-medium text-gray-800 sm:border-r sm:border-gray-200/80">
              <span className="text-base" aria-hidden>
                🧰
              </span>
              <span className="truncate">Devis personnalisables</span>
            </div>

            {/* Item 3 */}
            <div className="flex flex-1 items-center gap-2 px-4 py-2 text-sm font-medium text-gray-800">
              <span className="text-base" aria-hidden>
                ⚖️
              </span>
              <span className="truncate">CGV & CGU toujours à jour</span>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Rangée 1 : features produit principales */}
      <motion.div className="grid gap-8 md:grid-cols-3" variants={gridVariants}>
        <motion.div
          variants={cardVariants}
          whileHover="whileHover"
          className="h-full"
        >
          <FeatureCard
            icon={<IconLightning />}
            title="Devis en 2 minutes"
            color="accent"
          >
            Gabarits propres, champs intelligents, PDF nickel. Envoi par mail en
            un clic.
          </FeatureCard>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover="whileHover"
          className="h-full"
        >
          <FeatureCard
            icon={<IconShield />}
            title="Signature eIDAS-ready"
            color="brand"
          >
            Liens sécurisés, horodatage, trace complète. Conforme et simple pour
            tes clients.
          </FeatureCard>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover="whileHover"
          className="h-full"
        >
          <FeatureCard
            icon={<IconCoins />}
            title="Encaissement plus rapide"
            color="success"
          >
            Factures et relances auto, suivi clair des paiements. Moins de
            stress, plus de cash-flow.
          </FeatureCard>
        </motion.div>
      </motion.div>

      {/* Rangée 2 : atouts marque / conformité */}
      <motion.div className="grid gap-8 md:grid-cols-3" variants={gridVariants}>
        <motion.div
          variants={cardVariants}
          whileHover="whileHover"
          className="h-full"
        >
          <FeatureCard
            icon={<IconFlagFr />}
            title="Made in France"
            color="brand"
          >
            Développé et opéré en France, avec hébergement UE et respect des
            bonnes pratiques de protection des données.
          </FeatureCard>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover="whileHover"
          className="h-full"
        >
          <FeatureCard
            icon={<IconPencil />}
            title="Devis personnalisables"
            color="accent"
          >
            Modèles adaptables à ta charte (logo, couleurs, mentions). Sections,
            conditions et variables dynamiques.
          </FeatureCard>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover="whileHover"
          className="h-full"
        >
          <FeatureCard
            icon={<IconScale />}
            title="CGV & CGU toujours à jour"
            color="success"
          >
            Modèles rédigés pour les freelances français, alignés avec les obligations courantes. Mise à jour centralisée pour suivre l&apos;évolution du cadre légal.
          </FeatureCard>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
