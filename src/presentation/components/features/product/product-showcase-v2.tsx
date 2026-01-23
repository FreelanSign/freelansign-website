"use client";

import Card3D from "@/presentation/components/ui/card-3d/card-3d";
import TextReveal from "@/presentation/components/ui/text-reveal/text-reveal";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

import accountCreationImg from "./assets/account-creation.png";
import profileSetupImg from "./assets/profile-setup.png";
import quoteCreationImg from "./assets/quote-creation.png";
import quoteDownloadImg from "./assets/quote-download.png";

const features = [
  {
    icon: "⚡",
    title: "Devis personnalisables",
    description: "Créez des devis aux couleurs de votre marque avec des thèmes personnalisés",
    highlight: "#03C975",
  },
  {
    icon: "📋",
    title: "Mentions légales auto",
    description: "CGV et mentions légales françaises incluses automatiquement",
    highlight: "#03C975",
  },
  {
    icon: "📄",
    title: "Export PDF instantané",
    description: "Téléchargez vos devis en PDF professionnel en un clic",
    highlight: "#03C975",
  },
  {
    icon: "📊",
    title: "Suivi du CA",
    description: "Visualisez votre CA potentiel et vos taux d'acceptation",
    highlight: "#03C975",
  },
];

const screenshots = [
  {
    image: accountCreationImg,
    label: "Inscription",
    color: "from-[#03C975]/20 to-transparent",
  },
  {
    image: profileSetupImg,
    label: "Configuration",
    color: "from-[#03C975]/15 to-transparent",
  },
  {
    image: quoteCreationImg,
    label: "Création",
    color: "from-[#03C975]/25 to-transparent",
  },
  {
    image: quoteDownloadImg,
    label: "Téléchargement",
    color: "from-[#03C975]/10 to-transparent",
  },
];

export default function ProductShowcaseV2() {
  return (
    <div className="bg-[#FAF8F5]">
      {/* Section header */}
      <section id="produit" className="mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <TextReveal>
            <h2 className="text-5xl md:text-6xl font-black leading-tight mb-6 text-[#0a0a0a] tracking-tight">
              Comment fonctionne{" "}
              <span className="text-[#03C975]">FreelanSign</span> ?
            </h2>
          </TextReveal>

          <TextReveal delay={0.1}>
            <p className="text-xl text-gray-600 leading-relaxed">
              De l'inscription à l'envoi de vos devis, une solution pensée pour les freelances
              qui veulent gagner du temps.
            </p>
          </TextReveal>
        </div>

        {/* Bento grid - Asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative p-8 rounded-3xl bg-white border-2 border-gray-200 hover:border-[#03C975] transition-all duration-300 hover:shadow-xl"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2 text-[#0a0a0a]">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>

              {/* Accent line */}
              <div
                className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-b-3xl"
                style={{ backgroundColor: feature.highlight }}
              />
            </motion.div>
          ))}
        </div>

        {/* Screenshots showcase */}
        <div className="space-y-12">
          <div className="text-center">
            <h3 className="text-3xl md:text-4xl font-black mb-4 text-[#0a0a0a]">
              Aperçu de l'application
            </h3>
            <p className="text-lg text-gray-600">
              Interface intuitive conçue pour les freelances
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {screenshots.map((screenshot, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card3D className="group relative rounded-2xl overflow-hidden bg-white border-2 border-gray-200 hover:border-[#03C975] transition-colors duration-300">
                  {/* Browser chrome */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-100 border-b border-gray-200">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-white rounded-md px-3 py-1.5 text-xs text-gray-500 font-mono text-center">
                        app.freelansign.fr
                      </div>
                    </div>
                  </div>

                  {/* Screenshot */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br {screenshot.color}">
                    <Image
                      src={screenshot.image}
                      alt={`Capture d'écran - ${screenshot.label}`}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                      placeholder="blur"
                    />
                  </div>

                  {/* Label */}
                  <div className="absolute top-20 right-4 px-4 py-2 rounded-full bg-[#03C975] text-black font-bold text-sm shadow-lg">
                    {screenshot.label}
                  </div>
                </Card3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-5xl px-6 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-12 md:p-16 rounded-3xl bg-[#0a0a0a] overflow-hidden"
        >
          {/* Background accent */}
          <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full blur-[128px] opacity-30 bg-[#03C975]" />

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
                30 PLACES DISPONIBLES
              </span>

              <h2 className="text-4xl md:text-5xl font-black mb-6 text-white">
                Prêt à <span className="text-[#03C975]">simplifier</span> votre quotidien ?
              </h2>

              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Rejoignez la bêta gratuite et faites partie des premiers freelances à découvrir FreelanSign.
              </p>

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

              <p className="mt-6 text-sm text-gray-500">
                Sans carte bancaire · Accès complet gratuit
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
