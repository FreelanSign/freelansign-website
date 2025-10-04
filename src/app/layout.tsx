import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FreelanSign — Le toolkit des freelances",
  description: "Devis, factures, CGV, et + en un éclair.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh antialiased text-[var(--text)] bg-[var(--paper)]">{children}</body>
    </html>
  );
}
