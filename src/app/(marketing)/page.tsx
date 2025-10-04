import Hero from "@/presentation/components/features/landing/hero-section/hero-section";
import FeaturesSection from "@/presentation/components/features/landing/features-section/features-section";
import PricingSection from "@/presentation/components/features/landing/pricing-section/pricing-section";
import CTASection from "@/presentation/components/features/landing/cta-section/cta-section";

export default function Page() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <PricingSection />
      <CTASection />
    </>
  );
}
