import Image from "next/image";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] items-center bg-cream py-24">
      <Container className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="relative mb-8 h-40 w-40">
          <Image
            src="/images/products/original-hummus.png"
            alt=""
            fill
            className="object-contain opacity-90"
          />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.28em] text-olive-dark">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-4xl text-charcoal sm:text-5xl">
          This page isn&apos;t on the menu.
        </h1>
        <p className="mt-4 max-w-sm text-base leading-relaxed text-charcoal-soft">
          The page you&apos;re looking for may have moved or no longer exists. Let&apos;s get you
          back to something delicious.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/products" variant="ghost">
            Browse Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
