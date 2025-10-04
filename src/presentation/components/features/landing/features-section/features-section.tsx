import FeatureCard from "./features-card";

function IconLightning() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor" />
    </svg>
  );
}
function IconShield() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M12 2l7 4v6c0 5-3.5 9.5-7 10-3.5-.5-7-5-7-10V6l7-4z" fill="currentColor" />
    </svg>
  );
}
function IconCoins() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <circle cx="8" cy="8" r="4" fill="currentColor" />
      <circle cx="16" cy="16" r="4" fill="currentColor" />
    </svg>
  );
}
function IconFlagFr() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <rect x="0" y="2" width="8" height="20" fill="#0055A4" />
      <rect x="8" y="2" width="8" height="20" fill="#FFFFFF" />
      <rect x="16" y="2" width="8" height="20" fill="#EF4135" />
      <rect x="0" y="2" width="24" height="20" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.2" />
    </svg>
  );
}
function IconPencil() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor" />
      <path d="M20.71 7.04a1 1 0 0 0 0-1.41L18.37 3.3a1 1 0 0 0-1.41 0l-1.34 1.34 3.75 3.75 1.34-1.35z" fill="currentColor" />
    </svg>
  );
}
function IconScale() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
      <path d="M12 3l6 6h-4c0 3.5 3 5.5 3 8a3 3 0 0 1-6 0c0-2.5 3-4.5 3-8H6l6-6z" fill="currentColor" />
    </svg>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-6 py-20 space-y-12">
      <header className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold">
          Tout pour <span className="text-brand">facturer vite</span> et bien
        </h2>
        <p className="mt-4 text-lg opacity-80 leading-relaxed">
          De l'offre au paiement, sans friction : devis, signature eIDAS-ready,
          factures et relances.
        </p>

        {/* Badges de confiance */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-sm">
            {/* Mini drapeau FR */}
            <span className="inline-flex overflow-hidden rounded-[2px]">
              <span className="block h-3 w-2 bg-[#0055A4]" />
              <span className="block h-3 w-2 bg-white" />
              <span className="block h-3 w-2 bg-[#EF4135]" />
            </span>
            Made in France
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-sm">
            🧰 Devis personnalisables
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border bg-white/90 px-3 py-1 text-sm">
            ⚖️ 100% légal (CGU/CGV)
          </span>
        </div>
      </header>

      {/* Rangée 1 : features produit principales */}
      <div className="grid gap-8 md:grid-cols-3">
        <FeatureCard icon={<IconLightning />} title="Devis en 2 minutes" color="accent">
          Gabarits propres, champs intelligents, PDF nickel. Envoi par mail en un clic.
        </FeatureCard>
        <FeatureCard icon={<IconShield />} title="Signature eIDAS-ready" color="brand">
          Liens sécurisés, horodatage, trace complète. Conforme et simple pour tes clients.
        </FeatureCard>
        <FeatureCard icon={<IconCoins />} title="Encaissement plus rapide" color="success">
          Factures et relances auto, suivi clair des paiements. Moins de stress, plus de cash-flow.
        </FeatureCard>
      </div>

      {/* Rangée 2 : atouts marque / conformité */}
      <div className="grid gap-8 md:grid-cols-3">
        <FeatureCard icon={<IconFlagFr />} title="Made in France" color="brand">
          Développé et opéré en France, avec hébergement UE et respect des bonnes pratiques de protection des données.
        </FeatureCard>
        <FeatureCard icon={<IconPencil />} title="Devis personnalisables" color="accent">
          Modèles adaptables à ta charte (logo, couleurs, mentions). Sections, conditions et variables dynamiques.
        </FeatureCard>
        <FeatureCard icon={<IconScale />} title="100% légal (CGU/CGV)" color="success">
          Gestion des CGU & CGV centralisée, clauses standardisées et mise à jour facilitée pour rester conforme.
        </FeatureCard>
      </div>
    </section>
  );
}
