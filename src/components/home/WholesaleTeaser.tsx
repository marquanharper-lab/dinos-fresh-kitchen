import Image from "next/image";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import { RevealOnScroll } from "../RevealOnScroll";
import { Button } from "../Button";

const steps = [
  {
    number: "01",
    title: "Tell us about your business",
    body: "Share your business type, location, and the products you're interested in through our wholesale form.",
  },
  {
    number: "02",
    title: "Talk product fit",
    body: "We'll follow up to talk through volume, categories, and how Dino's fits your shelf, menu, or program.",
  },
  {
    number: "03",
    title: "Bring Dino's to your customers",
    body: "From there, we get product moving — the same recipes already trusted by Midwest grocers and co-ops.",
  },
];

export function WholesaleTeaser() {
  return (
    <section className="bg-beige py-24 lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Wholesale & Food Service"
            title="Bring authentic Mediterranean flavor to your shelf or menu."
            subtitle="Dino's supplies grocery stores, co-ops, specialty retailers, distributors, and food-service partners across the Midwest with hummus, dips, sauces, and spreads made in small batches for consistent, authentic flavor."
          />

          <div className="mt-10 flex flex-col gap-8">
            {steps.map((step, i) => (
              <RevealOnScroll key={step.number} delay={i * 0.1} className="flex gap-5">
                <span className="font-display text-3xl text-olive-dark/40">{step.number}</span>
                <div>
                  <h3 className="font-display text-xl text-charcoal">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-charcoal-soft">{step.body}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>

          <RevealOnScroll delay={0.3} className="mt-10">
            <Button href="/wholesale" variant="secondary">
              Start a Wholesale Inquiry
            </Button>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.15} className="relative overflow-hidden">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/brand/wholesale-mezze-plate.jpg"
              alt="Falafel plate with hummus, olives, pita, and fresh vegetables — the kind of Mediterranean spread Dino's helps retail and food-service partners build a menu around"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
