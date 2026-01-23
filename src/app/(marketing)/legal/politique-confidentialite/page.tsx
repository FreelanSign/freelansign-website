import LegalPageLayout from "@/presentation/components/features/legal/legal-page-layout";
import PolitiqueConfidentialiteContent from "@/presentation/components/features/legal/politique-confidentialite-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Politique de Confidentialité | FreelanSign",
  description:
    "Politique de confidentialité et protection des données personnelles de FreelanSign - 100% conforme RGPD. Aucun cookie, aucun tracking, respect total de votre vie privée.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Politique de Confidentialité | FreelanSign",
    description:
      "Politique de confidentialité et protection des données personnelles de FreelanSign - 100% conforme RGPD. Aucun cookie, aucun tracking.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function PolitiqueConfidentialitePage() {
  return (
    <LegalPageLayout
      title="Politique de Confidentialité"
      lastUpdated="23 janvier 2026"
    >
      <PolitiqueConfidentialiteContent />
    </LegalPageLayout>
  );
}
