import Image from "next/image";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import { RevealOnScroll } from "../RevealOnScroll";
import { Button } from "../Button";

export function BrandIntro() {
  return (
    <section className="bg-cream py-24 lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <RevealOnScroll className="relative order-2 aspect-[4/5] overflow-hidden lg:order-1">
          <Image
            src="/images/brand/ingredient-classic-hummus.jpg"
            alt="Bowl of Dino's hummus finished with olive oil, chickpeas, and fresh herbs"
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </RevealOnScroll>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Rooted in Family"
            title="Crafted with care, from our kitchen to your shelf."
          />
          <RevealOnScroll delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
              Dino&apos;s is a family-owned Mediterranean brand rooted in
              tradition, quality, and authentic flavor. Inspired by Greek
              recipes passed down through generations, our hummus, tzatziki,
              and spreads are crafted with care using simple, high-quality
              ingredients.
            </p>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
              Proudly made with integrity and purpose, Dino&apos;s products
              are available in select stores — bringing rich Mediterranean
              flavor from our family to yours, and ready to bring that same
              flavor to your business.
            </p>
            <div className="mt-8">
              <Button href="/about" variant="ghost">
                Our Story
              </Button>
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
