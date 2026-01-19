import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "FreelanSign — Le toolkit des freelances",
  description: "Devis, factures, CGV, et + en un éclair.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="min-h-dvh antialiased text-(--text) bg-(--paper)">
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
