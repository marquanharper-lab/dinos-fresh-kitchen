import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Button } from "@/components/Button";
import { retailers } from "@/data/retailers";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Where to Find Us",
  description:
    "Find Dino's authentic Mediterranean hummus, dips, and sauces at Midwest grocery stores and co-ops including Hy-Vee, Kowalski's, Lunds & Byerlys, and Mississippi Market.",
};

export default function FindUsPage() {
  return (
    <>
      <PageHero
        eyebrow="Where to Find Us"
        title="Dino's on a shelf near you."
        subtitle={site.availability}
      />

      <section className="bg-cream py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {retailers.map((retailer, i) => {
              const Wrapper = retailer.href ? "a" : "div";
              return (
                <RevealOnScroll key={retailer.name} delay={(i % 8) * 0.05}>
                  <Wrapper
                    {...(retailer.href
                      ? { href: retailer.href, target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="flex h-full flex-col items-center gap-4 border border-charcoal/10 bg-white/60 p-6 text-center transition-colors hover:border-charcoal/25"
                  >
                    {retailer.logo && (
                      <div className="relative h-16 w-full">
                        <Image
                          src={retailer.logo}
                          alt={retailer.name}
                          fill
                          sizes="180px"
                          className="object-contain"
                        />
                      </div>
                    )}
                    <span className="text-sm font-bold text-charcoal">{retailer.name}</span>
                    {retailer.href && (
                      <span className="text-xs font-bold uppercase tracking-[0.08em] text-navy">
                        Visit Website →
                      </span>
                    )}
                  </Wrapper>
                </RevealOnScroll>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-cream-warm py-20 lg:py-24">
        <Container className="mx-auto max-w-xl text-center">
          <RevealOnScroll>
            <h2 className="font-display text-3xl text-charcoal">Don&apos;t see a store near you?</h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal-soft">
              Product availability is always expanding. If you&apos;d like to see Dino&apos;s at
              your local grocery store or co-op, let us know — or if you&apos;re a retailer,
              distributor, or food-service buyer, start a wholesale conversation with us directly.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="/wholesale" variant="secondary">
                Wholesale Inquiries
              </Button>
              <Button href="/contact" variant="ghost">
                Contact Us
              </Button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
