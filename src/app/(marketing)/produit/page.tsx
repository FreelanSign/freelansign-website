import ProductShowcase from "@/presentation/components/features/product/product-showcase";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "Produit — FreelanSign | Comment ça marche",
  description: "Découvrez comment FreelanSign simplifie votre administratif : inscription, création de devis, personnalisation et envoi.",
};

export default function ProductPage() {
  return <ProductShowcase />;
}
