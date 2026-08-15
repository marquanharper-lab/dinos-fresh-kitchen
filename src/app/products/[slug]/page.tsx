import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/Container";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { Button } from "@/components/Button";
import { ProductCard } from "@/components/ProductCard";
import { ClaimBadges } from "@/components/products/ClaimBadges";
import {
  products,
  getProduct,
  getCategory,
  getRelatedProducts,
} from "@/data/products";
import { site } from "@/data/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description ?? product.tagline,
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description: product.description ?? product.tagline,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description ?? product.tagline,
    image: `${site.url}${product.image}`,
    brand: { "@type": "Brand", name: site.legalName },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="bg-cream pt-28 sm:pt-32">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8 text-xs text-charcoal-soft">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/products" className="hover:text-charcoal">
                  Products
                </Link>
              </li>
              {category && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href={`/products?category=${category.slug}`} className="hover:text-charcoal">
                      {category.name}
                    </Link>
                  </li>
                </>
              )}
              <li aria-hidden="true">/</li>
              <li className="text-charcoal" aria-current="page">
                {product.name}
              </li>
            </ol>
          </nav>
        </Container>
      </div>

      <section className="bg-cream pb-20">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <RevealOnScroll className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative aspect-square overflow-hidden border border-charcoal/10 bg-cream-warm">
              {product.eyebrow && (
                <span className="absolute left-5 top-5 z-10 rounded-sm bg-navy px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cream">
                  {product.eyebrow}
                </span>
              )}
              <Image
                src={product.image}
                alt={product.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-contain p-10"
              />
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.1}>
            <h1 className="font-display text-balance text-4xl leading-[1.08] text-charcoal sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-3 text-lg text-charcoal-soft">{product.tagline}</p>

            <div className="mt-6 flex items-center gap-4 text-sm">
              <span className="font-bold uppercase tracking-[0.1em] text-charcoal-soft">
                Size: {product.size}
              </span>
            </div>

            {product.verifiedDetail && (
              <div className="mt-6">
                <ClaimBadges product={product} />
              </div>
            )}

            <div className="mt-8 hairline" />

            {product.verifiedDetail ? (
              <>
                <p className="mt-8 leading-relaxed text-charcoal-soft">{product.description}</p>

                {product.craftedWithCare && (
                  <div className="mt-8">
                    <h2 className="font-display text-xl text-charcoal">Crafted with Care</h2>
                    <p className="mt-2 leading-relaxed text-charcoal-soft">{product.craftedWithCare}</p>
                  </div>
                )}

                {product.ingredients && (
                  <div className="mt-8 border border-charcoal/10 bg-white/60 p-6">
                    <h2 className="font-display text-xl text-charcoal">Ingredients</h2>
                    {product.ingredientsIntro && (
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
                        {product.ingredientsIntro}
                      </p>
                    )}
                    <p className="mt-4 text-sm leading-relaxed text-charcoal">
                      <span className="font-bold">Ingredients: </span>
                      {product.ingredients}
                    </p>
                    {product.contains && (
                      <p className="mt-3 text-sm font-bold text-tomato">
                        Contains: {product.contains}
                      </p>
                    )}
                    {product.warning && (
                      <p className="mt-2 text-sm text-charcoal-soft">{product.warning}</p>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="mt-8 border border-gold-dark/30 bg-gold-light/15 p-6">
                <p className="text-sm leading-relaxed text-charcoal-soft">{product.description}</p>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                  Looking for a full spec sheet — ingredients, allergens, and case details? Our
                  wholesale team can send one directly.
                </p>
              </div>
            )}

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button href="/find-us" variant="secondary">
                Find In Stores
              </Button>
              <Button href="/wholesale" variant="ghost">
                Wholesale Inquiry
              </Button>
            </div>
          </RevealOnScroll>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="bg-cream-warm py-20">
          <Container>
            <RevealOnScroll>
              <h2 className="font-display text-3xl text-charcoal">
                More from {category?.name ?? "Dino's"}
              </h2>
            </RevealOnScroll>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
              {related.map((p, i) => (
                <RevealOnScroll key={p.slug} delay={i * 0.08}>
                  <ProductCard product={p} />
                </RevealOnScroll>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
