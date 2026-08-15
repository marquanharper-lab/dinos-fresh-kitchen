import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { WholesaleForm } from "@/components/wholesale/WholesaleForm";
import { RetailPartners } from "@/components/RetailPartners";
import { categories } from "@/data/products";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Wholesale Inquiries",
  description:
    "Bring Dino's authentic Mediterranean hummus, dips, and sauces to your grocery store, co-op, restaurant, or distribution program. Start a wholesale inquiry.",
};

const servedBy = [
  {
    title: "Grocery & Retail",
    body: "Independent grocers, chains, and specialty markets looking to stock authentic, small-batch Mediterranean products.",
  },
  {
    title: "Co-ops & Natural Food Stores",
    body: "Community-focused retailers — the kind Dino's already partners with across Minnesota and the Midwest.",
  },
  {
    title: "Restaurants & Food Service",
    body: "Kitchens looking for consistent, ready-to-serve hummus, dips, and sauces built on a traditional Mediterranean recipe.",
  },
  {
    title: "Distributors",
    body: "Partners who can help bring Dino's products to more shelves and menus throughout the region.",
  },
];

const benefits = [
  {
    title: "Small-Batch Consistency",
    body: "Every product is made using trusted, traditional processes that protect freshness and flavor batch after batch.",
  },
  {
    title: "Simple, Trusted Ingredients",
    body: "100% extra virgin olive oil and premium tahini, with no shortcuts on quality.",
  },
  {
    title: "A Proven Shelf Presence",
    body: "Already trusted by Midwest grocers and co-ops including Hy-Vee, Kowalski's, Lunds & Byerlys, and Mississippi Market.",
  },
  {
    title: "Family-Owned Since 1975",
    body: "A recognizable, story-driven brand with real heritage — not another private-label spread.",
  },
];

export default function WholesalePage() {
  return (
    <>
      <PageHero
        eyebrow="Wholesale & Food Service"
        title="Bring Dino's to your shelf, menu, or program."
        subtitle="Dino's supplies grocery stores, co-ops, specialty retailers, distributors, and food-service partners with authentic Mediterranean hummus, dips, sauces, and spreads — made in Minnesota since 1975."
      />

      <section className="bg-cream py-20 lg:py-24">
        <Container>
          <SectionHeading eyebrow="Who We Serve" title="Built for professional buyers" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servedBy.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.08} className="border border-charcoal/10 bg-white/60 p-6">
                <h3 className="font-display text-xl text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">{item.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream-warm py-20 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading eyebrow="The Catalog" title="Three product lines, fourteen SKUs" />
            <div className="mt-8 flex flex-col divide-y divide-charcoal/10 border-t border-b border-charcoal/10">
              {categories.map((c, i) => (
                <RevealOnScroll key={c.slug} delay={i * 0.06} className="flex items-center justify-between py-5">
                  <div>
                    <h3 className="font-display text-lg text-charcoal">{c.name}</h3>
                    <p className="mt-1 text-sm text-charcoal-soft">{c.description}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
            <p className="mt-6 text-sm text-charcoal-soft">
              Every product ships in 10 oz retail containers (8 oz for stuffed grape leaves).
              Case pack and freight details are available on request.
            </p>
          </div>

          <RevealOnScroll delay={0.1} className="grid grid-cols-2 gap-4">
            <div className="relative aspect-square overflow-hidden bg-cream p-6">
              <Image
                src="/images/products/roasted-red-pepper-hummus.png"
                alt="Dino's Roasted Red Pepper Hummus"
                fill
                sizes="220px"
                className="object-contain p-4"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-cream p-6">
              <Image
                src="/images/products/garlic-herb-feta-dip.png"
                alt="Dino's Garlic & Herb Creamy Feta Dip"
                fill
                sizes="220px"
                className="object-contain p-4"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-cream p-6">
              <Image
                src="/images/products/tzatziki.png"
                alt="Dino's Tzatziki Yogurt & Cucumber Sauce"
                fill
                sizes="220px"
                className="object-contain p-4"
              />
            </div>
            <div className="relative aspect-square overflow-hidden bg-cream p-6">
              <Image
                src="/images/products/stuffed-grape-leaves.png"
                alt="Dino's Stuffed Grape Leaves"
                fill
                sizes="220px"
                className="object-contain p-4"
              />
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      <section className="bg-navy py-20 text-cream lg:py-24">
        <Container>
          <SectionHeading eyebrow="Why Dino's" title="What partners can count on" tone="light" />
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <RevealOnScroll key={b.title} delay={i * 0.08}>
                <h3 className="font-display text-lg text-gold-light">{b.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/75">{b.body}</p>
              </RevealOnScroll>
            ))}
          </div>
        </Container>
      </section>

      <RetailPartners showCta={false} className="bg-beige" />

      <section id="inquiry-form" className="bg-cream py-20 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Start the Conversation"
              title="Request wholesale pricing & info"
              subtitle="Tell us a bit about your business and what you're looking for. A member of our team will follow up personally — no automated sales funnel, just a real conversation."
            />
            <RevealOnScroll delay={0.15} className="mt-8 space-y-4 text-sm leading-relaxed text-charcoal-soft">
              <p>
                Prefer email? Reach us directly at{" "}
                <a href={`mailto:${site.email}`} className="font-bold text-navy underline">
                  {site.email}
                </a>
                .
              </p>
              <p>
                We respond to most wholesale inquiries within a few business days.
              </p>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.1} className="border border-charcoal/10 bg-white/50 p-6 sm:p-10">
            <WholesaleForm />
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
