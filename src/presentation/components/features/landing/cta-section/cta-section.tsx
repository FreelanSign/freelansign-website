import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Fond dégradé multi-couleurs */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute top-0 left-0 w-full h-full opacity-10"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, var(--brand), transparent 50%)",
          }}
        />
        <div
          className="absolute top-0 right-0 w-full h-full opacity-15"
          style={{
            background:
              "radial-gradient(circle at 70% 30%, var(--accent), transparent 50%)",
          }}
        />
        <div
          className="absolute bottom-0 left-1/2 w-full h-full opacity-10"
          style={{
            background:
              "radial-gradient(circle at 50% 70%, var(--success), transparent 50%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-4xl px-6 text-center relative">
        <div className="rounded-3xl border-2 border-gray-100 bg-white/95 backdrop-blur-sm py-16 px-8 shadow-2xl">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Prêt à gagner <span className="text-accent">5–10 h</span> par mois ?
          </h2>
          <p className="mt-4 text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            Rejoins l'accès anticipé et reçois la bêta dès son ouverture.
            <br />
            Aucun engagement, juste du temps gagné.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] px-8 py-4 text-white text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
            >
              Rejoindre l'accès anticipé
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>
          <p className="mt-6 text-sm opacity-60">
            Déjà{" "}
            <span className="font-semibold text-accent">200+ freelances</span>{" "}
            inscrits
          </p>
        </div>
      </div>
    </section>
  );
}
