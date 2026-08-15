import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Testimonials } from "@/components/Testimonials";
import { ClosingCTA } from "@/components/ClosingCTA";
import { Button } from "@/components/Button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Dino's Mediterranean Fresh began as a small festival stand in 1975. Learn the family story, our product philosophy, and our commitment to authentic Mediterranean flavor.",
};

const values = [
  {
    title: "Tradition",
    body: "Inspired by Greek recipes passed down through generations of the Adamidis family.",
  },
  {
    title: "Quality",
    body: "Every ingredient is carefully evaluated so each product is made with integrity, consistency, and care.",
  },
  {
    title: "Authentic Flavor",
    body: "100% extra virgin olive oil and premium tahini, prepared using trusted, traditional Mediterranean processes.",
  },
  {
    title: "Integrity & Purpose",
    body: "Proudly made products, produced in Minnesota, meant to bring people together over great food.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="From a festival stand to a family kitchen trusted across the Midwest."
        subtitle={`Founded by ${site.founders} in ${site.founded}.`}
      />

      <section className="bg-cream py-20 lg:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <RevealOnScroll className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/brand/badge-mark.png"
              alt="Bowl of Dino's hummus finished with olive oil, garlic, and lime"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </RevealOnScroll>
          <div>
            <SectionHeading eyebrow={`Est. ${site.founded}`} title="Brand origin" />
            <RevealOnScroll delay={0.1}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
                {site.originStory}
              </p>
            </RevealOnScroll>
          </div>
        </Container>
      </section>

      <section className="bg-olive-dark py-20 text-cream lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="What We Stand For"
            title="Mission & values"
            tone="light"
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealOnScroll key={v.title} delay={i * 0.08}>
                <h3 className="font-display text-xl text-gold-light">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/80">{v.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-warm py-20 lg:py-24">
        <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <SectionHeading eyebrow="Product Philosophy" title="Simple ingredients, traditional process" />
            <RevealOnScroll delay={0.1}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
                At Dino&apos;s, we believe great flavor starts with simple, high-quality
                ingredients. Every recipe is built on 100% extra virgin olive oil and premium
                tahini, then cooked using trusted, traditional Mediterranean processes that
                protect freshness and flavor — the same way it&apos;s been done since 1975.
              </p>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal-soft sm:text-lg">
                We carefully evaluate every ingredient we use so each product is made with
                integrity, consistency, and care — food you can feel good about serving to family,
                friends, or customers.
              </p>
            </RevealOnScroll>
          </div>
          <RevealOnScroll delay={0.1} className="order-1 relative aspect-[4/5] overflow-hidden lg:order-2">
            <Image
              src="/images/brand/ingredient-classic-hummus.jpg"
              alt="Bowl of Dino's hummus with olive oil, chickpeas, and fresh herbs"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-navy py-20 text-cream lg:py-24">
        <Container className="mx-auto max-w-2xl text-center">
          <SectionHeading
            eyebrow="Looking Ahead"
            title="A wholesale vision rooted in family values"
            tone="light"
            align="center"
          />
          <RevealOnScroll delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {site.availability} As we grow beyond our current retail partners, our goal stays
              the same as it was at that first festival stand: authentic Mediterranean flavor,
              made with integrity, for every table it reaches — including yours.
            </p>
            <div className="mt-8 flex justify-center">
              <Button href="/wholesale" variant="primary">
                Explore Wholesale Partnership
              </Button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      <Testimonials />
      <ClosingCTA />
    </>
  );
}
