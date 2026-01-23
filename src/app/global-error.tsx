'use client';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{
        margin: 0,
        padding: 0,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0a0a0a',
        color: '#FAF8F5',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}>
        <div style={{
          maxWidth: '500px',
          width: '100%',
          padding: '24px',
          textAlign: 'center'
        }}>
          {/* Minimal error indicator - single pulsing line */}
          <div style={{
            width: '120px',
            height: '4px',
            backgroundColor: '#03C975',
            margin: '0 auto 48px',
            animation: 'pulse 2s ease-in-out infinite'
          }} />

          <h1 style={{
            fontSize: '32px',
            fontWeight: 900,
            fontFamily: 'Outfit, sans-serif',
            marginBottom: '16px',
            letterSpacing: '-0.02em'
          }}>
            Erreur critique
          </h1>

          <p style={{
            fontSize: '18px',
            lineHeight: '1.6',
            color: 'rgba(250, 248, 245, 0.7)',
            marginBottom: '32px'
          }}>
            Une erreur critique s'est produite.
            <br />
            Veuillez rafraîchir la page.
          </p>

          <button
            onClick={reset}
            style={{
              display: 'inline-block',
              padding: '16px 32px',
              backgroundColor: '#03C975',
              color: '#0a0a0a',
              fontWeight: 700,
              fontSize: '16px',
              border: 'none',
              borderRadius: '16px',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              fontFamily: 'Outfit, sans-serif'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
            }}
            onMouseDown={(e) => {
              e.currentTarget.style.transform = 'scale(0.95)';
            }}
            onMouseUp={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
            }}
          >
            ↻ Rafraîchir
          </button>

          {/* Minimal footer */}
          <div style={{
            marginTop: '64px',
            fontSize: '12px',
            color: 'rgba(250, 248, 245, 0.4)',
            fontFamily: 'monospace'
          }}>
            FreelanSign
          </div>
        </div>

        <style>{`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
              transform: scaleX(1);
            }
            50% {
              opacity: 0.5;
              transform: scaleX(0.8);
            }
          }
        `}</style>
      </body>
    </html>
  );
}
