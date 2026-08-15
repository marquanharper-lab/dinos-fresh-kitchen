import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Button } from "@/components/Button";
import { faqs } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Dino's Mediterranean hummus, dips, and sauces — where to buy, where they're made, and our history since 1975.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions."
        subtitle="Have a question we didn't cover? Reach out — we're happy to help."
      />

      <section className="bg-cream py-20 lg:py-24">
        <Container className="mx-auto max-w-3xl">
          <RevealOnScroll>
            <FaqAccordion items={faqs} />
          </RevealOnScroll>

          <RevealOnScroll delay={0.15} className="mt-14 text-center">
            <h2 className="font-display text-2xl text-charcoal">Have a question we missed?</h2>
            <div className="mt-5">
              <Button href="/contact" variant="secondary">
                Contact Us
              </Button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
