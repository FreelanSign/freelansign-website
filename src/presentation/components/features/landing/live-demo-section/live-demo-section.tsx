"use client";

import { motion } from "framer-motion";
import { Briefcase, Check, CheckCircle2, Clock, Euro, FileText, User } from "lucide-react";
import { useState } from "react";

const demoSteps = [
  { id: "client", label: "Informations client", icon: User },
  { id: "prestation", label: "Prestations détaillées", icon: Briefcase },
  { id: "calculs", label: "Calculs automatiques", icon: Euro },
  { id: "legals", label: "Mentions légales", icon: FileText },
  { id: "export", label: "Export PDF", icon: CheckCircle2 },
];

const liveData = [
  { id: "client", field: "CLIENT", value: "Startup Tech SAS", Icon: User },
  { id: "prestation", field: "PRESTATION", value: "Développement site web", Icon: Briefcase },
  { id: "calculs", field: "MONTANT HT", value: "3 500 €", Icon: Euro },
  { id: "calculs", field: "TVA (20%)", value: "700 €", Icon: FileText },
  { id: "calculs", field: "TOTAL TTC", value: "4 200 €", Icon: CheckCircle2 },
];

export default function LiveDemoSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section className="relative bg-gradient-to-b from-gray-50 to-white py-20 md:py-32 overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(3,201,117,0.05),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(99,102,241,0.03),transparent_50%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-900 leading-[1.1] tracking-tight"
            >
              Votre devis généré
              <br />
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-[#03C975] to-emerald-500 bg-clip-text text-transparent">
                  en temps réel
                </span>
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-gray-600 mb-12 leading-relaxed max-w-md"
            >
              FreelanSign automatise la génération de vos devis : rapide, précis et professionnel.
            </motion.p>

            {/* Steps list */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-3"
            >
              {demoSteps.map((step) => {
                const Icon = step.icon;
                const isHovered = hoveredId === step.id;
                return (
                  <div
                    key={step.id}
                    className="flex items-center gap-4 group cursor-default"
                    onMouseEnter={() => setHoveredId(step.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <div className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300 ${
                      isHovered
                        ? "bg-[#03C975] text-white scale-110 shadow-lg shadow-[#03C975]/20"
                        : "bg-[#03C975]/10 text-[#03C975] group-hover:bg-[#03C975]/20"
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-base font-medium transition-colors duration-300 ${
                      isHovered ? "text-[#03C975]" : "text-gray-700"
                    }`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Right: Demo mockup */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Document mockup */}
            <div className="relative bg-white rounded-2xl shadow-xl border border-gray-200/80 overflow-hidden">
              {/* Header with macOS-style controls */}
              <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-b from-gray-50 to-white border-b border-gray-200/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs text-gray-500 font-medium tracking-wide">
                  devis-2024-001.pdf
                </span>
              </div>

              <div className="p-6 md:p-8">
                {/* Document title */}
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-1 tracking-tight">
                    DEVIS
                  </h3>
                  <p className="text-sm text-gray-500">N° 2024-001</p>
                </div>

                {/* Data fields */}
                <div className="space-y-2.5">
                  {liveData.map((item, index) => {
                    const Icon = item.Icon;
                    const isHovered = hoveredId === item.id;
                    return (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 border ${
                          isHovered
                            ? "bg-[#03C975]/5 border-[#03C975] scale-[1.02] shadow-sm translate-x-1"
                            : "bg-gray-50 hover:bg-gray-100 border-transparent"
                        }`}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex items-center justify-center w-10 h-10 rounded-lg border transition-colors ${
                            isHovered ? "bg-white border-[#03C975]/30" : "bg-white border-gray-200"
                          }`}>
                            <Icon className={`w-5 h-5 transition-colors ${
                              isHovered ? "text-[#03C975]" : "text-gray-600"
                            }`} />
                          </div>
                          <div>
                            <div className="text-xs text-gray-500 mb-0.5 font-medium tracking-wide">
                              {item.field}
                            </div>
                            <div className="text-gray-900 font-semibold text-base">
                              {item.value}
                            </div>
                          </div>
                        </div>
                        <div className={`flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300 ${
                          isHovered ? "bg-[#03C975] scale-110 shadow-lg shadow-[#03C975]/20" : "bg-[#03C975]"
                        }`}>
                          <Check className="w-4 h-4 text-white" strokeWidth={3} />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Mentions légales dummy section */}
                <div className={`mt-6 p-4 rounded-lg border-2 border-dashed transition-all duration-300 ${
                  hoveredId === "legals"
                    ? "border-[#03C975] bg-[#03C975]/5 scale-[1.02]"
                    : "border-gray-100 bg-transparent text-gray-300"
                }`}>
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className={`w-4 h-4 ${hoveredId === "legals" ? "text-[#03C975]" : "text-gray-300"}`} />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Mentions Légales</span>
                  </div>
                  <div className="space-y-1.5 opacity-40">
                    <div className="h-1.5 w-full bg-current rounded-full" />
                    <div className="h-1.5 w-[90%] bg-current rounded-full" />
                    <div className="h-1.5 w-[40%] bg-current rounded-full" />
                  </div>
                </div>

                {/* Completion indicator */}
                <div className={`mt-8 pt-6 border-t border-gray-200 flex items-center justify-center gap-2.5 transition-all duration-500 ${
                  hoveredId === "export" ? "scale-110" : ""
                }`}>
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 ${
                    hoveredId === "export" ? "bg-[#03C975] scale-125 shadow-xl shadow-[#03C975]/40" : "bg-[#03C975]"
                  }`}>
                    <Check className="w-5 h-5 text-white" strokeWidth={3} />
                  </div>
                  <span className={`font-semibold text-base transition-colors duration-300 ${
                    hoveredId === "export" ? "text-[#03C975]" : "text-gray-900"
                  }`}>
                    Devis prêt à envoyer
                  </span>
                </div>
              </div>
            </div>

            {/* Floating time badge */}
            <div className="absolute -top-7 -right-9 px-4 py-2.5 rounded-full bg-[#03C975] text-white text-sm font-bold shadow-lg">
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                2 min
              </span>
            </div>

            {/* Subtle shadow decoration */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#03C975]/10 to-transparent blur-3xl scale-110" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
