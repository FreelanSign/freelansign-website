import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative py-20 overflow-hidden">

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
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--accent)]/10 to-[var(--brand)]/10 text-[var(--accent)] text-sm font-semibold mb-6">
            <span className="animate-pulse">●</span>
            Bêta ouverte — 30 places
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
            Prêt à simplifier votre <span className="text-brand">administratif</span> ?
          </h2>
          <p className="mt-4 text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            Rejoignez les premiers freelances à tester FreelanSign gratuitement.
            <br />
            Votre avis façonne le produit final.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--brand)] to-[color-mix(in_oklab,var(--brand),var(--accent)_15%)] px-8 py-4 text-white text-lg font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-100"
            >
              Rejoindre la bêta gratuite
              <span className="group-hover:translate-x-1 transition-transform duration-100">
                →
              </span>
            </Link>
          </div>
          <p className="mt-6 text-sm opacity-60">
            Aucune carte bancaire requise · Accès complet pendant la bêta
          </p>
        </div>
      </div>
    </section>
  );
}
