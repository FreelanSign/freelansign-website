import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--paper)] px-6 overflow-hidden relative">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(var(--dark) 1px, transparent 1px),
            linear-gradient(90deg, var(--dark) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          animation: 'gridDrift 20s linear infinite'
        }} />
      </div>

      <div className="max-w-2xl w-full text-center relative z-10">
        {/* Fragmented 404 - pieces that float and reassemble on hover */}
        <div className="relative h-[240px] mb-12 group">
          {/* "4" left */}
          <div
            className="absolute left-[10%] top-0 text-[180px] font-black leading-none transition-all duration-700 ease-out"
            style={{
              fontFamily: 'Outfit, sans-serif',
              color: 'var(--dark)',
              letterSpacing: '-0.05em',
              transform: 'translate(0, 0) rotate(0deg)',
              opacity: 1
            }}
          >
            <span className="inline-block group-hover:animate-[reconstructLeft_0.7s_ease-out]">
              4
            </span>
          </div>

          {/* "0" center - with rotating inner circle */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-0 text-[180px] font-black leading-none transition-all duration-700 ease-out"
            style={{
              fontFamily: 'Outfit, sans-serif',
              color: 'var(--brand)',
              letterSpacing: '-0.05em'
            }}
          >
            <span className="inline-block relative">
              <span className="group-hover:animate-[spin_2s_ease-in-out]">0</span>
              {/* Orbiting dot */}
              <span
                className="absolute w-3 h-3 bg-[var(--brand)] rounded-full top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  animation: 'orbit 2s linear infinite'
                }}
              />
            </span>
          </div>

          {/* "4" right */}
          <div
            className="absolute right-[10%] top-0 text-[180px] font-black leading-none transition-all duration-700 ease-out"
            style={{
              fontFamily: 'Outfit, sans-serif',
              color: 'var(--dark)',
              letterSpacing: '-0.05em'
            }}
          >
            <span className="inline-block group-hover:animate-[reconstructRight_0.7s_ease-out]">
              4
            </span>
          </div>

          {/* Floating fragments - hidden initially, appear on hover */}
          <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-[var(--brand)] opacity-0 group-hover:opacity-20 transition-all duration-500 rounded-sm group-hover:animate-[floatFragment1_3s_ease-in-out_infinite]" />
          <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-[var(--dark)] opacity-0 group-hover:opacity-10 transition-all duration-500 rounded-sm group-hover:animate-[floatFragment2_4s_ease-in-out_infinite]" />
        </div>

        {/* Content */}
        <div className="space-y-6">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--dark)]" style={{ fontFamily: 'Outfit, sans-serif' }}>
            Page introuvable
          </h1>

          <p className="text-lg text-[var(--text-light)] max-w-md mx-auto leading-relaxed">
            Cette page n'existe pas ou a été déplacée.
            <br />
            Pas de panique, on vous ramène en terrain connu.
          </p>

          <div className="pt-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-[var(--brand)] text-[var(--dark)] font-bold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-[var(--brand)]/20 active:scale-95 group"
            >
              <span className="transition-transform group-hover:-translate-x-1">←</span>
              <span>Retour à l'accueil</span>
            </Link>
          </div>

          {/* Subtle hint */}
          <p className="text-sm text-[var(--text-light)]/60 pt-6 italic">
            Survolez les chiffres pour les voir se reconstituer
          </p>
        </div>
      </div>

    </div>
  );
}
