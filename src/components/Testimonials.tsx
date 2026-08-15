import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";
import { testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section className="bg-cream py-24 lg:py-28">
      <Container>
        <RevealOnScroll className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-olive-dark">
            Real Reviews
          </p>
          <h2 className="font-display text-3xl text-charcoal sm:text-4xl">
            What people are saying
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 0.1} className="flex flex-col">
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none" className="mb-4 text-gold-dark">
                <path
                  d="M11.6 0 6 20H0l3.2-13.4C1.8 5.5 0 3.6 0 0h11.6Zm16.4 0-5.6 20h-6l3.2-13.4C18.2 5.5 16.4 3.6 16.4 0H28Z"
                  fill="currentColor"
                />
              </svg>
              <p className="flex-1 text-sm leading-relaxed text-charcoal-soft">
                &ldquo;{t.quote}&rdquo;
              </p>
              <p className="mt-5 text-sm font-bold uppercase tracking-[0.08em] text-charcoal">
                {t.name}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
