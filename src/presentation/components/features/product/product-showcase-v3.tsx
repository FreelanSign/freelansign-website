"use client";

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
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "Personnalisation complète",
    description: "Thèmes sur mesure, votre logo, vos couleurs. Chaque devis reflète votre identité.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Mentions légales",
    description: "CGV et mentions obligatoires intégrées automatiquement à vos documents.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" />
      </svg>
    ),
    title: "Export PDF",
    description: "Générez et téléchargez vos devis en PDF professionnel instantanément.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "Suivi analytique",
    description: "Visualisez votre CA potentiel et vos taux d'acceptation en temps réel.",
  },
];

const screenshots = [
  {
    image: accountCreationImg,
    label: "Inscription",
    step: "01",
  },
  {
    image: profileSetupImg,
    label: "Configuration",
    step: "02",
  },
  {
    image: quoteCreationImg,
    label: "Création",
    step: "03",
  },
  {
    image: quoteDownloadImg,
    label: "Export",
    step: "04",
  },
];

export default function ProductShowcaseV3() {
  return (
    <div className="bg-[#FAF8F5]">
      {/* Section header */}
      <section id="produit" className="mx-auto max-w-7xl px-6 py-20 md:py-32">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#03C975]/5 border border-[#03C975]/10 text-[#03C975] text-sm font-semibold mb-8"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
            </svg>
            Comment ça marche
          </motion.div>

          <TextReveal>
            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-6 text-[#0a0a0a]">
              De l'idée au devis
              <br />
              <span className="text-[#03C975]">en 4 étapes</span>
            </h2>
          </TextReveal>

          <TextReveal delay={0.1}>
            <p className="text-xl text-gray-600 leading-relaxed font-sans">
              Une solution pensée pour ceux qui veulent passer moins de temps sur l'administratif.
            </p>
          </TextReveal>
        </div>

        {/* Features grid - plus élégant */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="h-full p-8 rounded-2xl bg-white border border-gray-200 hover:border-[#03C975] transition-all hover:shadow-xl">
                <div className="text-[#03C975] mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 text-[#0a0a0a]" style={{ fontFamily: 'var(--font-playfair)' }}>{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm font-sans">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Screenshots showcase - layout sophistiqué */}
        <div className="space-y-16">
          {screenshots.map((screenshot, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`grid md:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Text content */}
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <div className="inline-flex items-center gap-3 mb-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#03C975] text-black font-bold text-lg font-sans">
                    {screenshot.step}
                  </div>
                  <div>
                    <div className="text-sm text-gray-500 font-medium font-sans">Étape {screenshot.step}</div>
                    <div className="text-2xl font-bold text-[#0a0a0a]" style={{ fontFamily: 'var(--font-playfair)' }}>{screenshot.label}</div>
                  </div>
                </div>

                <p className="text-lg text-gray-600 leading-relaxed font-sans">
                  {index === 0 && "Créez votre compte en quelques secondes. Simple, rapide ET efficace."}
                  {index === 1 && "Configurez votre profil professionnel avec votre logo et vos informations."}
                  {index === 2 && "Générez des devis personnalisés avec notre éditeur intuitif."}
                  {index === 3 && "Exportez et envoyez vos devis en un clic. PDF professionnel inclus."}
                </p>
              </div>

              {/* Screenshot */}
              <div className={index % 2 === 1 ? "md:order-1" : ""}>
                <div className="group relative rounded-2xl overflow-hidden bg-white border border-gray-200 hover:border-[#03C975] transition-all shadow-xl">
                  {/* Browser chrome élégant */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 mx-4">
                      <div className="bg-white rounded-lg px-4 py-1.5 text-xs text-gray-500 font-mono text-center shadow-sm">
                        app.freelansign.fr
                      </div>
                    </div>
                  </div>

                  {/* Screenshot */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#03C975]/5 to-transparent">
                    <Image
                      src={screenshot.image}
                      alt={`Capture d'écran - ${screenshot.label}`}
                      fill
                      className="object-cover object-top"
                      placeholder="blur"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section - plus sophistiqué */}
      <section className="mx-auto max-w-7xl px-6 pb-20 md:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative p-12 md:p-20 rounded-3xl bg-gradient-to-br from-[#0a0a0a] to-[#0a0a0a] overflow-hidden"
        >
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[128px] opacity-30 bg-[#03C975]" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-[128px] opacity-20 bg-[#03C975]" />

          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `
                linear-gradient(to right, #03C975 1px, transparent 1px),
                linear-gradient(to bottom, #03C975 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
                Prêt à <span className="text-[#03C975]">transformer</span>
                <br />
                votre workflow ?
              </h2>

              <p className="text-xl text-gray-400 mb-10 font-sans">
                Rejoignez une communauté convaincue : passez à FreelanSign pour un administratif enfin simplifié.
              </p>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-[#03C975] text-black font-bold text-lg hover:shadow-2xl hover:shadow-[#03C975]/20 transition-all font-sans"
              >
                Rejoindre la bêta gratuite
                <motion.svg
                  className="w-5 h-5"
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
              </Link>

              <p className="mt-6 text-sm text-gray-500 font-sans">
                Sans carte bancaire · Accès complet · 30 places disponibles
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
