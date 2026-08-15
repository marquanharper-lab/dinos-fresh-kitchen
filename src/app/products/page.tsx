import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { ClosingCTA } from "@/components/ClosingCTA";
import { ProductsExplorer } from "@/components/products/ProductsExplorer";
import { products, categories } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Browse Dino's full lineup of authentic Mediterranean hummus, dips, sauces, spreads, and stuffed grape leaves — made in Minnesota since 1975.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Products"
        title="From our family to yours."
        subtitle="Smooth, authentic Mediterranean spreads — rich in flavor, made to be savored. Fourteen products across hummus, dips & sauces, and grape leaves."
      />

      <section className="bg-cream py-16 lg:py-20">
        <Container>
          <Suspense fallback={null}>
            <ProductsExplorer products={products} categories={categories} />
          </Suspense>
        </Container>
      </section>

      <ClosingCTA />
    </>
  );
}
