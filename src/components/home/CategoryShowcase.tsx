import Image from "next/image";
import Link from "next/link";
import { Container } from "../Container";
import { SectionHeading } from "../SectionHeading";
import { RevealOnScroll } from "../RevealOnScroll";
import { categories, getProductsByCategory } from "@/data/products";

const categoryImages: Record<string, string> = {
  hummus: "/images/products/original-hummus.png",
  "dips-sauces-spreads": "/images/products/garlic-herb-feta-dip.png",
  "grape-leaves": "/images/products/stuffed-grape-leaves.png",
};

export function CategoryShowcase() {
  return (
    <section className="bg-charcoal py-24 text-cream lg:py-32">
      <Container>
        <SectionHeading
          eyebrow="The Full Catalog"
          title="Shop by category"
          subtitle="Fourteen Mediterranean staples across three lines — built for snacking, sharing, and everyday menus."
          tone="light"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {categories.map((category, i) => {
            const count = getProductsByCategory(category.slug).length;
            return (
              <RevealOnScroll key={category.slug} delay={i * 0.1}>
                <Link
                  href={`/products?category=${category.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden border border-cream/15 bg-navy/40 p-8 transition-colors duration-300 hover:bg-navy/70"
                >
                  <div className="relative mb-8 h-36 w-full">
                    <Image
                      src={categoryImages[category.slug]}
                      alt=""
                      fill
                      sizes="240px"
                      className="object-contain object-left drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-light">
                    {count} {count === 1 ? "Product" : "Products"}
                  </span>
                  <h3 className="mt-2 font-display text-2xl text-cream">{category.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">
                    {category.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.1em] text-gold-light">
                    Shop {category.name}
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
