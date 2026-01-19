import BetaSection from "@/presentation/components/features/landing/beta-section/beta-section";
import CTASection from "@/presentation/components/features/landing/cta-section/cta-section";
import Hero from "@/presentation/components/features/landing/hero-section/hero-section";
import ProductShowcase from "@/presentation/components/features/product/product-showcase";

export default function Page() {
  return (
    <>
      <Hero />
      {/* <FeaturesSection /> */}
      <ProductShowcase />
      <BetaSection />
      <CTASection />
    </>
  );
}
