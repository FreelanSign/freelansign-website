"use client";

import TextReveal from "@/presentation/components/ui/text-reveal/text-reveal";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";

export default function HeroV2() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#0a0a0a]"
    >
      {/* Grain overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Accent neon glow */}
      <motion.div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-[128px] opacity-20"
        style={{
          background: "radial-gradient(circle, #03C975 0%, transparent 70%)",
          y,
        }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-6 py-20 md:py-32"
        style={{ opacity }}
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Text content */}
          <div className="space-y-8">
            {/* Beta badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#03C975]/10 border border-[#03C975]/20 text-[#03C975] text-sm font-bold tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#03C975] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#03C975]"></span>
                </span>
                BÊTA OUVERTE — 30 PLACES
              </span>
            </motion.div>

            {/* Main heading - Giant typography */}
            <div className="space-y-4">
              <TextReveal>
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-tighter text-white">
                  Devis
                  <br />
                  <span className="text-[#03C975]">Conformes</span>
                  <br />
                  en Minutes
                </h1>
              </TextReveal>

              <TextReveal delay={0.2}>
                <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-xl font-light">
                  La solution qui simplifie l'administratif des freelances.{" "}
                  <span className="text-white font-medium">
                    Devis personnalisables, mentions légales automatiques, suivi du CA.
                  </span>
                </p>
              </TextReveal>
            </div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/contact"
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#03C975] text-black font-bold text-lg overflow-hidden transition-transform hover:scale-105"
              >
                <span className="relative z-10">Rejoindre la bêta</span>
                <svg
                  className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform"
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

              <Link
                href="/#produit"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-gray-700 text-white font-bold text-lg hover:border-[#03C975] hover:text-[#03C975] transition-colors"
              >
                Découvrir le produit
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-6 text-sm text-gray-500"
            >
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                Développé en France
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

          {/* Right column - Visual accent */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative aspect-square">
              {/* Neon border box */}
              <div className="absolute inset-0 rounded-3xl border-2 border-[#03C975]/30 backdrop-blur-sm" />
              <div className="absolute inset-4 rounded-2xl border border-[#03C975]/20" />

              {/* Stats display */}
              <div className="absolute inset-0 flex flex-col justify-center items-center gap-8 p-12">
                <div className="text-center">
                  <div className="text-7xl font-black text-[#03C975] mb-2">100%</div>
                  <div className="text-lg text-gray-400 font-medium">Conforme légalement</div>
                </div>

                <div className="w-full h-px bg-gradient-to-r from-transparent via-[#03C975]/30 to-transparent" />

                <div className="grid grid-cols-2 gap-8 w-full">
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-1">-80%</div>
                    <div className="text-sm text-gray-500">Temps admin</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-black text-white mb-1">2min</div>
                    <div className="text-sm text-gray-500">Par devis</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
