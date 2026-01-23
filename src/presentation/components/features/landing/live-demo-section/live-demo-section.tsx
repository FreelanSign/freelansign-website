"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const demoSteps = [
  { label: "Informations client", delay: 0 },
  { label: "Prestations détaillées", delay: 300 },
  { label: "Calculs automatiques", delay: 600 },
  { label: "Mentions légales", delay: 900 },
  { label: "Export PDF", delay: 1200 },
];

const liveData = [
  { field: "Client", value: "Startup Tech SAS", icon: "👤" },
  { field: "Prestation", value: "Développement site web", icon: "💻" },
  { field: "Montant HT", value: "3 500 €", icon: "💰" },
  { field: "TVA (20%)", value: "700 €", icon: "📊" },
  { field: "Total TTC", value: "4 200 €", icon: "✅" },
];

// Container variants for staggered children
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const, // Custom easing for smoothness
    },
  },
};

export default function LiveDemoSection() {
  const [animationProgress, setAnimationProgress] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: false, margin: "-150px" });
  const animationRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!isInView) {
      setAnimationProgress(0);
      return;
    }

    // Single animation loop instead of multiple timers
    const startTime = Date.now();
    const duration = 2000; // Total animation duration

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setAnimationProgress(progress);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInView]);

  // Calculate active states based on progress
  const getStepProgress = (index: number) => {
    const stepDelay = demoSteps[index].delay / 2000;
    return animationProgress > stepDelay ? 1 : 0;
  };

  const getDataProgress = (index: number) => {
    const dataDelay = (index * 300 + 300) / 2000;
    return Math.max(0, Math.min(1, (animationProgress - dataDelay) * 4));
  };

  const completionProgress = Math.max(0, (animationProgress - 0.85) * 4);

  return (
    <section ref={containerRef} className="relative bg-[#0a0a0a] py-20 md:py-32 overflow-hidden">
      {/* Ambient gradient background */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 30% 50%, rgba(3, 201, 117, 0.15) 0%, transparent 50%)`,
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-[1.1] tracking-tight"
            >
              Votre devis généré
              <br />
              <span className="relative inline-block">
                <span className="text-[#03C975]">en temps réel</span>
                <motion.span
                  className="absolute -bottom-1 left-0 h-[3px] bg-[#03C975]"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
                />
              </span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed max-w-md"
            >
              Regardez comment FreelanSign automatise la création de vos documents professionnels.
              Rapide, précis, conforme.
            </motion.p>

            {/* Steps list - optimized with CSS transforms */}
            <motion.div variants={itemVariants} className="space-y-4">
              {demoSteps.map((step, index) => {
                const isActive = getStepProgress(index) > 0;

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 transition-all duration-400 ease-out"
                    style={{
                      opacity: isActive ? 1 : 0,
                      transform: `translateX(${isActive ? 0 : -10}px)`,
                      transitionDelay: `${step.delay}ms`,
                    }}
                  >
                    <div
                      className="relative flex items-center justify-center w-7 h-7 rounded-full border-2 transition-all duration-400"
                      style={{
                        borderColor: isActive ? "#03C975" : "#374151",
                        backgroundColor: isActive ? "#03C975" : "transparent",
                      }}
                    >
                      {isActive && (
                        <svg
                          className="w-4 h-4 text-black"
                          style={{
                            transform: `scale(${getStepProgress(index)})`,
                            transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                          }}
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
                        </svg>
                      )}
                    </div>
                    <span
                      className="text-sm md:text-base font-medium transition-colors duration-400"
                      style={{
                        color: isActive ? "#ffffff" : "#4b5563",
                      }}
                    >
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right: Animated demo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Document mockup */}
            <div
              className="relative p-6 md:p-8 rounded-2xl border border-gray-800/50 shadow-2xl backdrop-blur-sm"
              style={{
                background: "linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(10, 10, 10, 0.98) 100%)",
                willChange: "transform",
              }}
            >
              {/* Header with traffic lights */}
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-800/50">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-[11px] text-gray-500 font-mono tracking-wider">
                  devis-2024-001.pdf
                </span>
              </div>

              {/* Document title */}
              <div
                className="mb-10 transition-opacity duration-500"
                style={{ opacity: animationProgress > 0.1 ? 1 : 0 }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-1 tracking-tight">
                  DEVIS
                </h3>
                <p className="text-sm text-gray-500 font-mono">N° 2024-001</p>
              </div>

              {/* Data fields animating in - GPU-optimized */}
              <div className="space-y-3">
                {liveData.map((item, index) => {
                  const progress = getDataProgress(index);
                  const isVisible = progress > 0;

                  return (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 rounded-xl backdrop-blur-sm"
                      style={{
                        opacity: progress,
                        transform: `translateY(${(1 - progress) * 10}px)`,
                        backgroundColor: "rgba(31, 41, 55, 0.4)",
                        borderLeft: isVisible ? "2px solid #03C975" : "2px solid transparent",
                        transition: "border-color 0.3s ease",
                        willChange: "transform, opacity",
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl md:text-2xl">{item.icon}</span>
                        <div>
                          <div className="text-[11px] text-gray-500 mb-1 uppercase tracking-wider font-mono">
                            {item.field}
                          </div>
                          <div className="text-white font-semibold text-sm md:text-base">
                            {item.value}
                          </div>
                        </div>
                      </div>
                      {isVisible && (
                        <div
                          style={{
                            transform: `scale(${progress})`,
                            transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                          }}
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
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Completion indicator */}
              <div
                className="mt-8 pt-6 border-t border-gray-800/50 flex items-center justify-center gap-3 text-[#03C975]"
                style={{
                  opacity: completionProgress,
                  transform: `scale(${0.9 + completionProgress * 0.1})`,
                  transition: "transform 0.4s ease-out",
                }}
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-semibold text-sm md:text-base">Devis prêt à envoyer</span>
              </div>
            </div>

            {/* Floating badge - simplified animation */}
            <div
              className="absolute -top-4 -right-4 px-5 py-2.5 rounded-full bg-[#03C975] text-black text-sm font-bold shadow-xl"
              style={{
                transform: `translateY(${Math.sin(animationProgress * Math.PI * 4) * 8}px)`,
                willChange: "transform",
              }}
            >
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                2 min
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
