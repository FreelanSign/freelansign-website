import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-white to-[color-mix(in_oklab,var(--paper),white_70%)]">
      {/* Décor avec les 3 couleurs */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(closest-side,var(--brand),transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -left-32 h-80 w-80 rounded-full blur-3xl opacity-15"
        style={{
          background:
            "radial-gradient(closest-side,var(--success),transparent)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-1/4 h-96 w-96 rounded-full blur-3xl opacity-25"
        style={{
          background: "radial-gradient(closest-side,var(--accent),transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-24 text-center relative">
        <Image
          src="/brand/logo.png"
          alt="Logo FreelanSign"
          width={420}
          height={420}
          priority
          className="mx-auto mb-8 h-auto w-[360px] md:w-[400px] lg:w-[420px] drop-shadow-lg"
          sizes="(min-width: 1024px) 420px, (min-width: 768px) 400px, 360px"
        />
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
          Des <span className="text-brand">devis</span> et{" "}
          <span className="text-accent">signatures</span>
          <br className="hidden md:block" />
          en minutes, pas en heures.
        </h1>
        <p className="mt-6 text-lg md:text-xl opacity-80 max-w-3xl mx-auto leading-relaxed">
          FreelanSign vous accompagne dans la création, la signature et le
          suivi de vos devis.
          <br className="hidden sm:block" />
          <span className="font-semibold text-accent">
            Gagnes 5–10 heures par mois
          </span>{" "}
          et gardes l'esprit libre.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contact"
            className="group inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-3.5 text-white text-lg font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            Rejoindre l'accès anticipé
            <span className="ml-2 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
          <a
            href="#features"
            className="inline-flex items-center justify-center rounded-xl border-2 border-gray-200 bg-white/80 backdrop-blur px-8 py-3.5 text-lg font-semibold hover:border-accent hover:text-accent transition-all"
          >
            Voir comment ça marche ?
          </a>
        </div>
        <div className="mt-8 flex items-center justify-center gap-6 text-sm opacity-70">
          <span className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-success"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Aucune carte bancaire requise
          </span>
          <span className="flex items-center gap-1.5">
            <svg
              className="w-4 h-4 text-success"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            Données hébergées en France
          </span>
        </div>
      </div>
    </section>
  );
}
