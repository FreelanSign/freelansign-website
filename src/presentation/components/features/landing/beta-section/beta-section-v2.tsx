"use client";

import TextReveal from "@/presentation/components/ui/text-reveal/text-reveal";
import { motion } from "framer-motion";
import Link from "next/link";

export default function BetaSectionV2() {
  return (
    <section id="beta" className="bg-[#0a0a0a] py-20 md:py-32">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-12 md:p-16 rounded-3xl border-2 border-gray-800 overflow-hidden"
        >
          {/* Background accent */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[128px] opacity-20 bg-[#03C975]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-[128px] opacity-10 bg-[#03C975]" />

          <div className="relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#03C975]/10 border border-[#03C975]/20 text-[#03C975] text-sm font-bold tracking-wide mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#03C975] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#03C975]"></span>
                </span>
                30 PLACES DISPONIBLES EN BÊTA
              </span>

              <TextReveal>
                <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
                  Prêt à <span className="text-[#03C975]">simplifier</span> votre quotidien ?
                </h2>
              </TextReveal>

              <TextReveal delay={0.1}>
                <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                  Rejoignez la bêta gratuite et faites partie des premiers freelances à découvrir FreelanSign.
                </p>
              </TextReveal>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 px-10 py-5 rounded-xl bg-[#03C975] text-black font-bold text-lg hover:scale-105 transition-transform"
                >
                  Rejoindre la bêta maintenant
                  <svg
                    className="w-5 h-5 group-hover:translate-x-1 transition-transform"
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
                </Link>
              </motion.div>

              <p className="mt-6 text-sm text-gray-500">
                Sans carte bancaire · Accès complet gratuit · Testez toutes les fonctionnalités
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
