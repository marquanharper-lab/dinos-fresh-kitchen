import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-32 text-cream sm:pb-20 sm:pt-40">
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden="true"
      />
      <Container className="relative">
        <RevealOnScroll>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.32em] text-gold-light">
            {eyebrow}
          </p>
          <h1 className="font-display text-balance max-w-2xl text-4xl leading-[1.08] sm:text-5xl lg:text-[3.25rem]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
              {subtitle}
            </p>
          )}
        </RevealOnScroll>
      </Container>
    </section>
  );
}
