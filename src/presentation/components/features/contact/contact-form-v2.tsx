"use client";

import { EmailJSContactRepository } from "@/infrastructure/repositories/emailjs-contact.repository";
import TextReveal from "@/presentation/components/ui/text-reveal/text-reveal";
import { motion } from "framer-motion";
import { useState } from "react";
import toast from "react-hot-toast";

const activityTypes = [
  "Développeur / Tech",
  "Designer / Créatif",
  "Consultant / Coach",
  "Rédacteur / Traducteur",
  "Marketing / Communication",
  "Autre",
];

const repository = new EmailJSContactRepository();

export default function ContactFormV2() {
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setLoading(true);

    try {
      await repository.sendContactForm({
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        activity: formData.get("activity") as string,
        message: formData.get("message") as string,
      });

      toast.success("Demande envoyée avec succès ! Nous vous recontacterons rapidement.");
      form.reset();
    } catch (error) {
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-6 py-32">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#03C975]/10 border border-[#03C975]/20 text-[#03C975] text-sm font-bold tracking-wide mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#03C975] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#03C975]"></span>
              </span>
              30 PLACES DISPONIBLES
            </span>
          </motion.div>

          <TextReveal>
            <h1 className="text-5xl md:text-6xl font-black mb-6 text-[#0a0a0a] tracking-tight leading-[1.15] pb-2">
              Rejoindre la{" "}
              <span className="text-[#03C975]">bêta gratuite</span>
            </h1>
          </TextReveal>

          <TextReveal delay={0.1}>
            <p className="text-xl text-gray-600 leading-relaxed">
              Testez FreelanSign gratuitement et façonnez le produit avec nous.
            </p>
          </TextReveal>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative p-8 md:p-12 rounded-3xl bg-white border-2 border-gray-200 shadow-xl"
        >
          <form onSubmit={onSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-bold text-[#0a0a0a] mb-2 uppercase tracking-wide"
              >
                Nom complet
              </label>
              <input
                id="name"
                name="name"
                required
                placeholder="Jean Dupont"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 bg-[#FAF8F5] focus:border-[#03C975] focus:bg-white focus:ring-0 focus:outline-none transition-all text-[#0a0a0a] font-medium"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-bold text-[#0a0a0a] mb-2 uppercase tracking-wide"
              >
                Email professionnel
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="jean@monentreprise.fr"
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 bg-[#FAF8F5] focus:border-[#03C975] focus:bg-white focus:ring-0 focus:outline-none transition-all text-[#0a0a0a] font-medium"
              />
            </div>

            <div>
              <label
                htmlFor="activity"
                className="block text-sm font-bold text-[#0a0a0a] mb-2 uppercase tracking-wide"
              >
                Type d'activité
              </label>
              <select
                id="activity"
                name="activity"
                required
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 bg-[#FAF8F5] focus:border-[#03C975] focus:bg-white focus:ring-0 focus:outline-none transition-all appearance-none cursor-pointer text-[#0a0a0a] font-medium"
              >
                <option value="">Sélectionnez votre activité</option>
                {activityTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-bold text-[#0a0a0a] mb-2 uppercase tracking-wide"
              >
                Message <span className="text-gray-400 normal-case">(optionnel)</span>
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Décrivez vos besoins ou posez-nous une question..."
                rows={4}
                className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 bg-[#FAF8F5] focus:border-[#03C975] focus:bg-white focus:ring-0 focus:outline-none transition-all resize-none text-[#0a0a0a] font-medium"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full group relative inline-flex items-center justify-center gap-2 px-8 py-5 rounded-xl bg-[#03C975] text-black font-bold text-lg overflow-hidden transition-transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Envoi en cours...
                </>
              ) : (
                <>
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
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Sans carte bancaire · Accès complet gratuit
          </p>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-gray-600"
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Développé en France
          </span>
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5 text-[#03C975]" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Hébergé dans l'UE
          </span>
        </motion.div>
      </div>
    </main>
  );
}
