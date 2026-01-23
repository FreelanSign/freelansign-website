'use client';

import { useEffect, useState } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [isGlitching, setIsGlitching] = useState(true);

  useEffect(() => {
    console.error('Application error:', error);

    // Stop glitch animation after initial effect
    const timer = setTimeout(() => setIsGlitching(false), 1200);
    return () => clearTimeout(timer);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--paper)] px-6 relative overflow-hidden">
      {/* Glitch scanline effect */}
      {isGlitching && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,.03) 2px, rgba(0,0,0,.03) 4px)',
            animation: 'scanline 8s linear infinite'
          }}
        />
      )}

      <div className="max-w-xl w-full relative z-10">
        {/* Error icon - animated brackets that pulse */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            <div className="text-6xl font-black text-[var(--brand)] animate-pulse" style={{ fontFamily: 'Outfit, sans-serif' }}>
              <span className={`inline-block transition-all duration-300 ${isGlitching ? 'translate-x-[-8px] opacity-70' : ''}`}>{'['}</span>
              <span className="inline-block mx-4">!</span>
              <span className={`inline-block transition-all duration-300 ${isGlitching ? 'translate-x-[8px] opacity-70' : ''}`}>{']'}</span>
            </div>

            {/* Glitch layers */}
            {isGlitching && (
              <>
                <div
                  className="absolute inset-0 text-6xl font-black text-red-500 opacity-30"
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    animation: 'glitchLeft 0.3s infinite',
                    mixBlendMode: 'multiply'
                  }}
                >
                  <span className="inline-block">{'['}</span>
                  <span className="inline-block mx-4">!</span>
                  <span className="inline-block">{']'}</span>
                </div>
                <div
                  className="absolute inset-0 text-6xl font-black text-blue-500 opacity-30"
                  style={{
                    fontFamily: 'Outfit, sans-serif',
                    animation: 'glitchRight 0.3s infinite',
                    mixBlendMode: 'multiply'
                  }}
                >
                  <span className="inline-block">{'['}</span>
                  <span className="inline-block mx-4">!</span>
                  <span className="inline-block">{']'}</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-6">
          <h1
            className={`text-3xl md:text-4xl font-bold text-[var(--dark)] transition-all duration-500 ${isGlitching ? 'blur-[2px]' : 'blur-0'}`}
            style={{ fontFamily: 'Outfit, sans-serif' }}
          >
            Une erreur est survenue
          </h1>

          <p className="text-lg text-[var(--text-light)] max-w-md mx-auto leading-relaxed">
            Nous sommes désolés, une erreur inattendue s'est produite. Notre équipe en a été informée.
          </p>

          {/* Error details - subtle, technical */}
          {process.env.NODE_ENV === 'development' && error.message && (
            <div className="mt-6 p-4 bg-[var(--dark)]/5 rounded-lg border border-[var(--dark)]/10">
              <p className="text-xs font-mono text-[var(--text-light)] break-all">
                {error.message}
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <button
              onClick={reset}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[var(--brand)] text-[var(--dark)] font-bold text-lg transition-all hover:scale-105 hover:shadow-xl hover:shadow-[var(--brand)]/20 active:scale-95"
            >
              <span>↻</span>
              <span>Réessayer</span>
            </button>

            <a
              href="/"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-[var(--dark)] text-[var(--paper)] font-bold text-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95"
            >
              <span>←</span>
              <span>Accueil</span>
            </a>
          </div>

          {/* Status indicator */}
          <div className="pt-8 flex items-center justify-center gap-2">
            <div className="w-2 h-2 bg-[var(--brand)] rounded-full animate-pulse" />
            <p className="text-xs text-[var(--text-light)]/60 font-mono">
              Système opérationnel
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
