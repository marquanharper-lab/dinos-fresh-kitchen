import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group relative flex flex-col overflow-hidden border border-charcoal/10 bg-white/60 transition-all duration-300 hover:border-charcoal/20 hover:shadow-[0_18px_40px_-20px_rgba(33,29,24,0.35)]"
    >
      <div className="relative aspect-square overflow-hidden bg-cream-warm">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 90vw"
          priority={priority}
          className="object-contain p-6 transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />
        {product.eyebrow && (
          <span className="absolute left-4 top-4 rounded-sm bg-navy px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-cream">
            {product.eyebrow}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1.5 border-t border-charcoal/10 px-5 py-5">
        <h3 className="font-display text-xl leading-tight text-charcoal">{product.name}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-charcoal-soft">{product.tagline}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-charcoal-soft/70">
            {product.size}
          </span>
          <span
            className={cn(
              "inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.1em] text-navy",
              "after:content-['→'] after:transition-transform after:duration-300 group-hover:after:translate-x-1"
            )}
          >
            View Product
          </span>
        </div>
      </div>
    </Link>
  );
}
