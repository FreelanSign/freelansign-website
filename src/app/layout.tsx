import type { Metadata } from "next";
import { Inter, Outfit, Playfair_Display } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FreelanSign — Le toolkit des freelances",
  description: "Devis, factures, CGV, et + en un éclair.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`min-h-dvh antialiased text-(--text) bg-(--paper) ${inter.variable} ${outfit.variable} ${playfair.variable} ${inter.className}`}>
        {children}
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
