"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const demoSteps = [
  { label: "Informations client", delay: 0 },
  { label: "Prestations détaillées", delay: 800 },
  { label: "Calculs automatiques", delay: 1600 },
  { label: "Mentions légales", delay: 2400 },
  { label: "Export PDF", delay: 3200 },
];

const liveData = [
  { field: "Client", value: "Startup Tech SAS", icon: "👤" },
  { field: "Prestation", value: "Développement site web", icon: "💻" },
  { field: "Montant HT", value: "3 500 €", icon: "💰" },
  { field: "TVA (20%)", value: "700 €", icon: "📊" },
  { field: "Total TTC", value: "4 200 €", icon: "✅" },
];

export default function LiveDemoSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [visibleData, setVisibleData] = useState<number[]>([]);
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-100px" });

  useEffect(() => {
    if (!isInView) {
      setCurrentStep(0);
      setVisibleData([]);
      return;
    }

    // Animate steps
    const stepTimers = demoSteps.map((step, index) =>
      setTimeout(() => {
        setCurrentStep(index + 1);
      }, step.delay)
    );

    // Animate data fields
    const dataTimers = liveData.map((_, index) =>
      setTimeout(() => {
        setVisibleData((prev) => [...prev, index]);
      }, index * 600 + 500)
    );

    return () => {
      stepTimers.forEach(clearTimeout);
      dataTimers.forEach(clearTimeout);
    };
  }, [isInView]);

  return (
    <section ref={containerRef} className="bg-[#0a0a0a] py-20 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#03C975]/5 border border-[#03C975]/10 text-[#03C975] text-sm font-semibold mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#03C975] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#03C975]"></span>
              </span>
              Démo en direct
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight"
            >
              Votre devis généré
              <br />
              <span className="text-[#03C975]">en temps réel</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-400 mb-10 leading-relaxed"
            >
              Regardez comment FreelanSign automatise la création de vos documents professionnels.
              Rapide, précis, conforme.
            </motion.p>

            {/* Steps list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-3"
            >
              {demoSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  animate={
                    isInView && currentStep > index
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0.3, x: -20 }
                  }
                  transition={{ duration: 0.4, delay: step.delay / 1000 }}
                >
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-all ${
                      currentStep > index
                        ? "border-[#03C975] bg-[#03C975]"
                        : "border-gray-700 bg-transparent"
                    }`}
                  >
                    {currentStep > index && (
                      <motion.svg
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-4 h-4 text-black"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    )}
                  </div>
                  <span
                    className={`text-sm font-medium transition-colors ${
                      currentStep > index ? "text-white" : "text-gray-600"
                    }`}
                  >
                    {step.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right: Animated demo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Document mockup */}
            <div className="relative p-8 rounded-2xl border-2 border-gray-800 bg-gradient-to-br from-gray-900 to-gray-950 shadow-2xl">
              {/* Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs text-gray-500 font-mono">devis-2024-001.pdf</span>
              </div>

              {/* Document title */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-8"
              >
                <h3 className="text-2xl font-bold text-white mb-2">DEVIS</h3>
                <p className="text-sm text-gray-400">N° 2024-001</p>
              </motion.div>

              {/* Data fields animating in */}
              <div className="space-y-4">
                {liveData.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      visibleData.includes(index)
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 10 }
                    }
                    transition={{ duration: 0.4 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-800/50 border border-gray-700/50"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <div className="text-xs text-gray-400 mb-1">{item.field}</div>
                        <div className="text-white font-semibold">{item.value}</div>
                      </div>
                    </div>
                    {visibleData.includes(index) && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <svg
                          className="w-5 h-5 text-[#03C975]"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Completion indicator */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={
                  visibleData.length === liveData.length
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.9 }
                }
                transition={{ delay: 0.3 }}
                className="mt-6 pt-6 border-t border-gray-800 flex items-center justify-center gap-2 text-[#03C975]"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-semibold">Devis prêt à envoyer</span>
              </motion.div>
            </div>

            {/* Floating elements */}
            <motion.div
              className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-[#03C975] text-black text-sm font-bold shadow-lg"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              2 min
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
