import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import { RevealOnScroll } from "../RevealOnScroll";
import { ProductCard } from "../ProductCard";
import { Button } from "../Button";
import { products } from "@/data/products";

const featuredSlugs = [
  "original-hummus",
  "roasted-red-pepper-hummus",
  "garlic-herb-feta-dip",
  "tzatziki",
];

export function FeaturedProducts() {
  const featured = featuredSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is (typeof products)[number] => Boolean(p));

  return (
    <section className="bg-cream-warm py-24 lg:py-32">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="From Our Family to Yours"
            title="Featured products"
            subtitle="Smooth, authentic Mediterranean spreads — rich in flavor, made to be savored."
          />
          <RevealOnScroll delay={0.1} className="shrink-0">
            <Button href="/products" variant="ghost">
              View All Products
            </Button>
          </RevealOnScroll>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {featured.map((product, i) => (
            <RevealOnScroll key={product.slug} delay={i * 0.08}>
              <ProductCard product={product} priority={i < 2} />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
