import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-gray-200 bg-gradient-to-b from-white to-[var(--paper)]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3 mb-8">
          <div>
            <h3 className="font-bold text-xl mb-3 bg-gradient-to-r from-[var(--brand)] to-[var(--accent)] bg-clip-text text-transparent">
              FreelanSign
            </h3>
            <p className="text-sm opacity-80 leading-relaxed">
              Le toolkit des freelances pour gagner du temps sur le juridique et
              l'administratif.
            </p>
          </div>
          <nav className="grid gap-3 text-sm">
            <h4 className="font-semibold text-gray-900 mb-1">Navigation</h4>
            <Link
              href="/blog"
              className="opacity-75 hover:text-accent hover:opacity-100 transition-all"
            >
              Blog
            </Link>
            <Link
              href="/contact"
              className="opacity-75 hover:text-accent hover:opacity-100 transition-all"
            >
              Contact
            </Link>
            <a
              href="#pricing"
              className="opacity-75 hover:text-accent hover:opacity-100 transition-all"
            >
              Tarifs
            </a>
          </nav>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Rejoins-nous</h4>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[var(--accent)] to-[color-mix(in_oklab,var(--accent),var(--brand)_30%)] px-4 py-2 text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
            >
              Accès anticipé
              <span>→</span>
            </Link>
          </div>
        </div>
        <div className="pt-6 border-t border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm opacity-70">
          <p>© {year} FreelanSign — Tous droits réservés.</p>
          <div className="flex gap-4">
            <span className="text-success">🇫🇷</span>
            <span>Données hébergées en France</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
