import Image from "next/image";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import { RevealOnScroll } from "../RevealOnScroll";
import { Button } from "../Button";
import { site } from "@/data/site";

export function BrandStory() {
  return (
    <section className="bg-navy py-24 text-cream lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <RevealOnScroll className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/brand/badge-mark.png"
            alt="Bowl of Dino's hummus with olive oil, garlic, and lime"
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </RevealOnScroll>

        <div>
          <SectionHeading
            eyebrow={`Est. ${site.founded} · ${site.madeIn}`}
            title="From a festival stand to a Mediterranean staple."
            tone="light"
          />
          <RevealOnScroll delay={0.1}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-cream/80 sm:text-lg">
              {site.originStory}
            </p>
            <div className="mt-8">
              <Button href="/about" variant="outline-light">
                Read Our Full Story
              </Button>
            </div>
          </RevealOnScroll>
        </div>
      </Container>
    </section>
  );
}
