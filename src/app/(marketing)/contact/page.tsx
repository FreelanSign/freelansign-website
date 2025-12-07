'use client';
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

export default function ContactPage() {
    const [loading, setLoading] = useState(false);
    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        setLoading(true);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: formData.get("name"),
                    email: formData.get("email"),
                    activity: formData.get("activity"),
                    message: formData.get("message"),
                }),
            });
            if (!response.ok) {
                throw new Error("Failed to send email");
            }
            toast.success("Demande envoyée avec succès ! Nous vous recontacterons rapidement.");
            e.currentTarget.reset();
        } catch (error) {
            console.error(error);
            toast.error("Une erreur est survenue. Veuillez réessayer.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-[80vh] flex items-center justify-center px-6 py-16">
            <div className="w-full max-w-lg">
                {/* Badge Beta */}
                <div className="text-center mb-8">
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white text-sm font-semibold mb-4">
                        <span className="animate-pulse">●</span>
                        30 places disponibles
                    </span>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                        Rejoindre la <span className="text-brand">bêta gratuite</span>
                    </h1>
                    <p className="text-lg opacity-70">
                        Testez FreelanSign gratuitement et façonnez le produit avec nous.
                    </p>
                </div>

                {/* Formulaire */}
                <div className="rounded-3xl border-2 border-gray-100 bg-white/95 backdrop-blur-sm p-8 shadow-xl">
                    <form onSubmit={onSubmit} className="space-y-5">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Nom complet
                            </label>
                            <input
                                id="name"
                                name="name"
                                required
                                placeholder="Jean Dupont"
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-[var(--brand)] focus:ring-0 focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Email professionnel
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                placeholder="jean@monentreprise.fr"
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-[var(--brand)] focus:ring-0 focus:outline-none transition-colors"
                            />
                        </div>

                        <div>
                            <label htmlFor="activity" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Type d&apos;activité
                            </label>
                            <select
                                id="activity"
                                name="activity"
                                required
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-[var(--brand)] focus:ring-0 focus:outline-none transition-colors appearance-none cursor-pointer"
                            >
                                <option value="">Sélectionnez votre activité</option>
                                {activityTypes.map((type) => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Message <span className="text-gray-400">(optionnel)</span>
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                placeholder="Décrivez vos besoins ou posez-nous une question..."
                                rows={3}
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 bg-white focus:border-[var(--brand)] focus:ring-0 focus:outline-none transition-colors resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-6 py-4 text-white font-bold shadow-lg hover:shadow-xl hover:scale-[1.02] hover:-translate-y-0.5 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                        >
                            {loading ? (
                                <>
                                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Envoi en cours...
                                </>
                            ) : (
                                <>
                                    Rejoindre la bêta
                                    <span>→</span>
                                </>
                            )}
                        </button>
                    </form>

                    <p className="mt-6 text-center text-sm opacity-60">
                        Aucune carte bancaire requise · Accès complet gratuit
                    </p>
                </div>

                {/* Trust indicators */}
                <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm opacity-60">
                    <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Made in France
                    </span>
                    <span className="flex items-center gap-1.5">
                        <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        Hébergé en UE
                    </span>
                </div>
            </div>
        </main>
    );
}
