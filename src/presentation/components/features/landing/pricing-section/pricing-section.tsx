import Link from "next/link";

function Plan({
  name,
  price,
  children,
  featured = false,
}: {
  name: string;
  price: string;
  children: React.ReactNode;
  featured?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl p-8 flex flex-col relative transition-all ${
        featured
          ? "bg-gradient-to-br from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white shadow-2xl scale-105 border-2 border-orange-400"
          : "bg-white border-2 border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200"
      }`}
    >
      {featured && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-accent px-4 py-1 rounded-full text-sm font-bold shadow">
          Recommandé
        </div>
      )}
      <h3
        className={`font-bold text-xl ${
          featured ? "text-white" : "text-gray-900"
        }`}
      >
        {name}
      </h3>
      <div className="mt-3 text-5xl font-extrabold">
        {price} <span className="text-lg font-normal opacity-80">/mois</span>
      </div>
      <ul className="mt-6 space-y-3 flex-1">{children}</ul>
      <Link
        href="/contact"
        className={`mt-8 inline-flex justify-center items-center gap-2 rounded-xl px-6 py-3 font-semibold transition-all ${
          featured
            ? "bg-white text-accent hover:bg-gray-50 shadow-lg"
            : "bg-brand text-white hover:bg-opacity-90"
        }`}
      >
        Accès anticipé
        <span>→</span>
      </Link>
    </div>
  );
}

function Feature({
  children,
  featured = false,
}: {
  children: React.ReactNode;
  featured?: boolean;
}) {
  return (
    <li
      className={`flex items-start gap-2 ${
        featured ? "text-white" : "text-gray-700"
      }`}
    >
      <svg
        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
          featured ? "text-white" : "text-success"
        }`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
          clipRule="evenodd"
        />
      </svg>
      <span>{children}</span>
    </li>
  );
}

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="mx-auto max-w-7xl px-6 py-20 bg-gradient-to-b from-transparent to-[var(--paper)]"
    >
      <header className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl md:text-5xl font-bold">
          Tarifs simples, <span className="text-accent">transparents</span>
        </h2>
        <p className="mt-4 text-lg opacity-80">
          Commence gratuitement. Passe en Pro dès que tu veux accélérer.
        </p>
      </header>
      <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto items-center">
        <Plan name="Gratuit" price="0€">
          <Feature>Devis illimités</Feature>
          <Feature>Export PDF propre</Feature>
          <Feature>1 modèle de devis</Feature>
        </Plan>
        <Plan name="Pro" price="15€" featured>
          <Feature featured>Signatures eIDAS‑ready</Feature>
          <Feature featured>Relances automatiques</Feature>
          <Feature featured>Modèles multiples + branding</Feature>
          <Feature featured>Support prioritaire</Feature>
        </Plan>
      </div>
    </section>
  );
}
