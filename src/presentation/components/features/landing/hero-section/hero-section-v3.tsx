"use client";

import TextReveal from "@/presentation/components/ui/text-reveal/text-reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

export default function HeroV3() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  // Less aggressive opacity fade - only fade to 0.6 instead of 0 for better mobile readability
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.6]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.98]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100vh] flex items-center overflow-hidden bg-gradient-to-b from-white via-[#FEFDFB] to-[#FAF8F5]"
    >
      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #03C975 1px, transparent 1px),
            linear-gradient(to bottom, #03C975 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-48 md:pb-32"
        style={{ opacity, scale }}
      >
        <div className="max-w-5xl">
          {/* Main heading avec animation sophistiquée */}
          <div className="space-y-6 mb-12">
            <TextReveal>
              <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[1.1] tracking-tighter text-[#0a0a0a] pb-4">
                Devis professionnels
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10">en quelques</span>
                  <motion.span
                    className="absolute -bottom-2 left-0 right-0 h-3 bg-[#03C975] opacity-30"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                </span>{" "}
                <span className="text-[#03C975]">minutes</span>
              </h1>
            </TextReveal>

            <TextReveal delay={0.2}>
              <p className="text-xl md:text-2xl text-gray-600 leading-relaxed max-w-3xl font-light">
                Générez des devis personnalisables avec mentions légales intégrées.{" "}
                <span className="text-[#0a0a0a] font-medium">
                  Suivez votre CA, téléchargez vos PDF et gagnez du temps.
                </span>
              </p>
            </TextReveal>
          </div>

          {/* Bandeau Beta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-[#03C975]/10 border-2 border-[#03C975]/20 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span className="text-base font-bold text-[#03C975]">La bêta est ouverte</span>
              </div>
              <span className="text-sm text-gray-600">30 places disponibles</span>
            </div>
          </motion.div>

          {/* CTAs avec animation au hover sophistiquée */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mb-16"
          >
            <Link
              href="/contact"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-[#03C975] text-black font-bold text-lg overflow-hidden transition-all hover:shadow-2xl hover:shadow-[#03C975]/20"
            >
              <span className="relative z-10">Rejoindre la bêta</span>
              <motion.svg
                className="relative z-10 w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </motion.svg>
              <motion.span
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </Link>

            <Link
              href="/#produit"
              className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl border-2 border-gray-300 text-[#0a0a0a] font-bold text-lg hover:border-[#03C975] hover:bg-[#03C975]/5 transition-all"
            >
              Découvrir le produit
              <svg
                className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </Link>
          </motion.div>

          {/* Stats/Features grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl"
          >
            {[
              { value: "2 min", label: "Par devis en moyenne" },
              { value: "30+", label: "Fonctionnalités incluses" },
              { value: "100%", label: "Gratuit en bêta" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="relative group"
                whileHover={{ y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <div className="p-6 rounded-2xl border border-gray-200 bg-white backdrop-blur-sm hover:border-[#03C975]/30 transition-colors">
                  <div className="text-3xl font-bold text-[#03C975] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#03C975]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl" />
              </motion.div>
            ))}
          </motion.div>

          {/* Trust indicators - sans mention légale */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap items-center gap-6 mt-12 text-sm text-gray-700"
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Made in France
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Hébergé dans l'UE
            </span>
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Sans CB
            </span>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator élégant */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3 text-gray-500"
        >
          <span className="text-xs uppercase tracking-widest font-medium">Découvrir</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 rounded-full bg-[#03C975]"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
