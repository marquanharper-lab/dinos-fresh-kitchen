import Image from "next/image";
import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";
import { Button } from "./Button";

export function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-24 text-cream lg:py-28">
      <div className="pointer-events-none absolute -right-16 top-1/2 hidden w-64 -translate-y-1/2 opacity-90 lg:block xl:w-80">
        <Image
          src="/images/products/tzatziki.png"
          alt=""
          width={480}
          height={480}
          className="h-auto w-full object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
        />
      </div>
      <div className="pointer-events-none absolute -left-20 top-1/2 hidden w-56 -translate-y-1/2 rotate-[-12deg] opacity-70 lg:block xl:w-72">
        <Image
          src="/images/products/roasted-garlic-hummus.png"
          alt=""
          width={480}
          height={480}
          className="h-auto w-full object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
        />
      </div>

      <Container className="relative mx-auto max-w-2xl text-center">
        <RevealOnScroll>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-gold-light">
            Ready When You Are
          </p>
          <h2 className="font-display text-balance text-4xl leading-tight sm:text-5xl">
            Let&apos;s bring Dino&apos;s to your shelf, menu, or table.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-cream/75">
            Whether you&apos;re a grocer, distributor, food-service partner,
            or simply looking for your nearest jar of hummus — we&apos;d love
            to hear from you.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/wholesale" variant="primary">
              Wholesale Inquiries
            </Button>
            <Button href="/contact" variant="outline-light">
              Contact Us
            </Button>
          </div>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
