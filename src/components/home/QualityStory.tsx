import Image from "next/image";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import { RevealOnScroll } from "../RevealOnScroll";

const commitments = [
  {
    title: "100% Extra Virgin Olive Oil",
    body: "Every recipe starts with 100% extra virgin olive oil and premium tahini for rich, authentic flavor.",
  },
  {
    title: "Simple, Trusted Ingredients",
    body: "We carefully evaluate every ingredient for integrity, consistency, and care — no shortcuts, no fillers.",
  },
  {
    title: "Traditional Mediterranean Process",
    body: "Cooked and prepared using trusted, traditional processes that protect freshness and flavor.",
  },
  {
    title: "Locally Crafted in Minnesota",
    body: "Every product is produced in Minnesota, the same way it has been since our family started in 1975.",
  },
];

export function QualityStory() {
  return (
    <section className="relative overflow-hidden bg-olive-dark py-24 text-cream lg:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Ingredients You Can Trust"
            title="Quality starts before the recipe does."
            tone="light"
          />
          <RevealOnScroll delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-cream/80 sm:text-lg">
              Great flavor starts with simple, high-quality ingredients.
              Whether it&apos;s creamy chickpeas, fresh-squeezed lemon, or
              slow-roasted garlic, every Dino&apos;s recipe is built to
              deliver a smooth texture and authentic taste in every bite.
            </p>
          </RevealOnScroll>

          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {commitments.map((item, i) => (
              <RevealOnScroll key={item.title} delay={0.1 + i * 0.08}>
                <dt className="font-display text-lg text-gold-light">{item.title}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-cream/75">{item.body}</dd>
              </RevealOnScroll>
            ))}
          </dl>
        </div>

        <RevealOnScroll delay={0.15} className="relative grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden">
            <Image
              src="/images/brand/hero-2.png"
              alt="Bowl of hummus with warm pita and chickpeas, ready to share"
              fill
              sizes="(min-width: 1024px) 55vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/brand/ingredient-jalapeno-above.jpg"
              alt="Fresh jalapeño and Mediterranean ingredients used in Dino's hummus"
              fill
              sizes="(min-width: 1024px) 27vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden">
            <Image
              src="/images/brand/ingredient-jalapeno-1.jpg"
              alt="Fresh ingredients prepared for Dino's hummus"
              fill
              sizes="(min-width: 1024px) 27vw, 45vw"
              className="object-cover"
            />
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
