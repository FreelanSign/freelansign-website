import LegalPageLayout from "@/presentation/components/features/legal/legal-page-layout";
import MentionsLegalesContent from "@/presentation/components/features/legal/mentions-legales-content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mentions Légales | FreelanSign",
  description:
    "Mentions légales de FreelanSign - Informations sur l'éditeur, le directeur de publication, l'hébergement et la propriété intellectuelle.",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Mentions Légales | FreelanSign",
    description:
      "Mentions légales de FreelanSign - Informations sur l'éditeur, le directeur de publication, l'hébergement et la propriété intellectuelle.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function MentionsLegalesPage() {
  return (
    <LegalPageLayout title="Mentions Légales" lastUpdated="23 janvier 2026">
      <MentionsLegalesContent />
    </LegalPageLayout>
  );
}
