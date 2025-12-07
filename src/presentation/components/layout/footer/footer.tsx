import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gray-200 bg-gradient-to-b from-white to-[var(--paper)]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <h3 className="font-bold text-xl bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] bg-clip-text text-transparent">
                FreelanSign
              </h3>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] text-white text-xs font-semibold">
                Bêta
              </span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              La solution SaaS qui simplifie le flux de travail administratif
              des professionnels indépendants.
            </p>
          </div>
          <nav className="grid gap-3 text-sm">
            <h4 className="font-semibold text-gray-900 mb-1">Navigation</h4>
            <Link
              href="/produit"
              className="opacity-75 hover:text-accent hover:opacity-100 transition-all duration-100"
            >
              Produit
            </Link>
            <Link
              href="/#features"
              className="opacity-75 hover:text-accent hover:opacity-100 transition-all duration-100"
            >
              Fonctionnalités
            </Link>
            <Link
              href="/contact"
              className="opacity-75 hover:text-accent hover:opacity-100 transition-all duration-100"
            >
              Contact
            </Link>
          </nav>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Rejoignez la bêta</h4>
            <p className="text-sm opacity-70 mb-4">
              30 places disponibles pour tester gratuitement FreelanSign.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_20%)] px-4 py-2 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all duration-100"
            >
              Rejoindre la bêta
              <span>→</span>
            </Link>
          </div>
        </div>
        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm opacity-70">
          <p>© {year} FreelanSign — Tous droits réservés.</p>
          <div className="flex gap-4">
            <span className="text-success">🇪🇺</span>
            <span>Données hébergées au sein de l&apos;Union Européenne</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
