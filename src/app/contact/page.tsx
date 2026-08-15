import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Container } from "@/components/Container";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { ContactForm } from "@/components/ContactForm";
import { Button } from "@/components/Button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Dino's Fresh Kitchen. For wholesale, distributor, or food-service inquiries, visit our Wholesale page — for everything else, send us a message.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Get in touch."
        subtitle="Questions, feedback, or just want to say hello? Send us a message and we'll get back to you."
      />

      <section className="bg-cream py-20 lg:py-24">
        <Container className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <RevealOnScroll>
              <h2 className="font-display text-2xl text-charcoal">General Inquiries</h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                <a href={`mailto:${site.email}`} className="font-bold text-navy underline">
                  {site.email}
                </a>
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.08} className="mt-10 border border-charcoal/10 bg-white/60 p-6">
              <h3 className="font-display text-lg text-charcoal">
                Looking for wholesale, distributor, or food-service pricing?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                Head to our dedicated Wholesale page — it&apos;s the fastest way to reach the
                right person on our team.
              </p>
              <div className="mt-4">
                <Button href="/wholesale" variant="secondary">
                  Wholesale Inquiries
                </Button>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delay={0.16} className="mt-10">
              <h3 className="font-display text-lg text-charcoal">Follow Along</h3>
              <div className="mt-3 flex gap-5">
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold uppercase tracking-[0.08em] text-navy hover:text-navy-dark"
                >
                  Facebook
                </a>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold uppercase tracking-[0.08em] text-navy hover:text-navy-dark"
                >
                  Instagram
                </a>
              </div>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.1} className="border border-charcoal/10 bg-white/50 p-6 sm:p-10">
            <ContactForm />
          </RevealOnScroll>
        </Container>
      </section>
    </>
  );
}
