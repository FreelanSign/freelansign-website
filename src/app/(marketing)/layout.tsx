import "@/app/globals.css";
import FooterV2 from "@/presentation/components/layout/footer/footer-v2";
import HeaderV2 from "@/presentation/components/layout/header/header-v2";
import GrainOverlay from "@/presentation/components/ui/grain-overlay/grain-overlay";

export const metadata = {
  title: "FreelanSign — Devis conformes en minutes pour freelances",
  description: "La solution qui simplifie l'administratif des freelances. Devis personnalisables, mentions légales automatiques, suivi du CA. Bêta gratuite ouverte.",
  metadataBase: new URL("https://freelansign.fr"),
  keywords: [
    "devis freelance",
    "facture freelance",
    "mentions légales",
    "CGV freelance",
    "gestion administrative freelance",
    "outil freelance",
    "SaaS freelance France",
  ],
  openGraph: {
    title: "FreelanSign — Devis conformes en minutes",
    description: "La solution qui simplifie l'administratif des freelances. Devis personnalisables, mentions légales automatiques, suivi du CA.",
    type: "website",
    locale: "fr_FR",
    siteName: "FreelanSign",
    url: "https://freelansign.fr",
    images: [
      {
        url: "/brand/logo.png",
        width: 700,
        height: 700,
        alt: "FreelanSign — Devis conformes en minutes",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FreelanSign — Devis conformes en minutes",
    description: "La solution qui simplifie l'administratif des freelances.",
    creator: "@bertrand_dev",
    images: ["/brand/logo.png"],
  },
  authors: [{ name: "Bertrand Renaudin", url: "https://www.linkedin.com/in/bertrand-renaudin" }],
  robots: {
    index: true,
    follow: true,
  },
};

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh flex flex-col bg-[var(--paper)] text-[var(--text)]">
      <GrainOverlay />
      <HeaderV2 />
      <main className="flex-1">{children}</main>
      <FooterV2 />
    </div>
  );
}
