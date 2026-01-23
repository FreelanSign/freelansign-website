import Link from "next/link";

export default function FooterV2() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-900">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-2xl font-black text-white">FreelanSign</h3>
              <span className="px-3 py-1 rounded-full bg-[#03C975]/10 border border-[#03C975]/20 text-[#03C975] text-xs font-bold">
                BÊTA
              </span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-sm">
              Le toolkit des freelances pour automatiser devis, mentions légales et suivi du CA.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com/bertrand_dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 border border-gray-800 hover:border-[#03C975] hover:bg-[#03C975]/10 transition-all"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 text-gray-400 group-hover:text-[#03C975] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/bertrand-renaudin"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 border border-gray-800 hover:border-[#03C975] hover:bg-[#03C975]/10 transition-all"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 text-gray-400 group-hover:text-[#03C975] transition-colors" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Navigation
            </h4>
            <nav className="space-y-3 text-sm">
              <Link
                href="/#produit"
                className="block text-gray-400 hover:text-[#03C975] transition-colors"
              >
                Produit
              </Link>
              <Link
                href="/#beta"
                className="block text-gray-400 hover:text-[#03C975] transition-colors"
              >
                Bêta
              </Link>
              <Link
                href="/contact"
                className="block text-gray-400 hover:text-[#03C975] transition-colors"
              >
                Contact
              </Link>
            </nav>
          </div>

          {/* Trust indicators */}
          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">
              Nos engagements
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#03C975] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <div className="text-white font-medium">Développé en France</div>
                  <div className="text-gray-500 text-xs">Code et design français</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#03C975] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <div>
                  <div className="text-white font-medium">Données hébergées dans l'UE</div>
                  <div className="text-gray-500 text-xs">RGPD compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {year} FreelanSign. Tous droits réservés.
          </p>

          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="/legal/mentions-legales" className="hover:text-[#03C975] transition-colors">
              Mentions légales
            </Link>
            <Link href="/legal/politique-confidentialite" className="hover:text-[#03C975] transition-colors">
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
