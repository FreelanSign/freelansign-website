import "@/app/globals.css";
import Footer from "@/presentation/components/layout/footer/footer";
import Header from "@/presentation/components/layout/header/header";

export const metadata = {
  title: "FreelanSign — Vos devis professionnels en quelques minutes",
  description: "Le toolkit des freelances pour automatiser devis, signature et facturation.",
  metadataBase: new URL("https://freelansign.fr"),
  openGraph: {
    title: "FreelanSign — Vos devis professionnels en quelques minutes",
    description: "Le toolkit des freelances pour automatiser devis, signature et facturation.",
    type: "website",
    locale: "fr_FR",
    siteName: "FreelanSign",
    images: [
      {
        url: "./public/brand/logo.png",
        width: 700,
        height: 700,
        alt: "FreelanSign — Vos devis professionnels en quelques minutes",
      },
    ],
    authors: ["Bertrand Renaudin"],
  },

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
