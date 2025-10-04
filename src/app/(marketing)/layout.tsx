import "@/app/globals.css";
import type { Metadata } from "next";
import Header from "@/presentation/components/layout/header/header";
import Footer from "@/presentation/components/layout/footer/footer";

export const metadata: Metadata = {
  title: "FreelanSign — Des devis et signatures en minutes",
  description: "Le toolkit des freelances pour automatiser devis, signature et facturation.",
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--paper)] text-[var(--text)]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
