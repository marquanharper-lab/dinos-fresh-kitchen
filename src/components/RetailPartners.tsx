import Image from "next/image";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { RevealOnScroll } from "./RevealOnScroll";
import { Button } from "./Button";
import { retailers } from "@/data/retailers";
import { site } from "@/data/site";

export function RetailPartners({
  showCta = true,
  className,
}: {
  showCta?: boolean;
  className?: string;
}) {
  return (
    <section className={`bg-cream-warm py-24 lg:py-28 ${className ?? ""}`}>
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Where to Find Us"
            title="Trusted by Midwest grocers & co-ops"
            subtitle={site.availability}
          />
          {showCta && (
            <RevealOnScroll delay={0.1} className="shrink-0">
              <Button href="/find-us" variant="ghost">
                Full Retailer List
              </Button>
            </RevealOnScroll>
          )}
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {retailers.map((retailer, i) => {
            const Wrapper = retailer.href ? "a" : "div";
            return (
              <RevealOnScroll key={retailer.name} delay={(i % 6) * 0.05}>
                <Wrapper
                  {...(retailer.href
                    ? { href: retailer.href, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-24 items-center justify-center border border-charcoal/10 bg-white/70 p-4 grayscale transition-all duration-300 hover:grayscale-0 hover:border-charcoal/20"
                  aria-label={retailer.name}
                  title={retailer.name}
                >
                  {retailer.logo ? (
                    <div className="relative h-full w-full">
                      <Image
                        src={retailer.logo}
                        alt={retailer.name}
                        fill
                        sizes="140px"
                        className="object-contain"
                      />
                    </div>
                  ) : (
                    <span className="text-center text-xs font-bold text-charcoal-soft">
                      {retailer.name}
                    </span>
                  )}
                </Wrapper>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
