import { Hero } from "@/components/home/Hero";
import { BrandIntro } from "@/components/home/BrandIntro";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { CategoryShowcase } from "@/components/home/CategoryShowcase";
import { QualityStory } from "@/components/home/QualityStory";
import { WholesaleTeaser } from "@/components/home/WholesaleTeaser";
import { BrandStory } from "@/components/home/BrandStory";
import { Testimonials } from "@/components/Testimonials";
import { RetailPartners } from "@/components/RetailPartners";
import { ClosingCTA } from "@/components/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandIntro />
      <FeaturedProducts />
      <CategoryShowcase />
      <QualityStory />
      <WholesaleTeaser />
      <BrandStory />
      <Testimonials />
      <RetailPartners />
      <ClosingCTA />
    </>
  );
}
