"use client";
import { motion, type Variants } from "framer-motion";
import FeatureCard from "./FeaturesCards";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.02, when: "beforeChildren" } },
};

export default function FeaturesGrid() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="mx-auto grid max-w-7xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6"
    >
      <FeatureCard
        icon={<span className="text-2xl">🧾</span>}
        title="Devis rapides"
        color="brand"
      >
        Crée, envoie et signe en quelques clics.
      </FeatureCard>

      <FeatureCard
        icon={<span className="text-2xl">✍️</span>}
        title="Signature simple"
        color="accent"
      >
        Parcours de signature fluide pour toi et tes clients.
      </FeatureCard>

      <FeatureCard
        icon={<span className="text-2xl">📊</span>}
        title="Suivi & relances"
        color="success"
      >
        Statuts, rappels et relances automatisées.
      </FeatureCard>
    </motion.section>
  );
}
