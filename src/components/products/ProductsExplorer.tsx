"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ProductCard } from "../ProductCard";
import type { Category, Product } from "@/data/products";
import { cn } from "@/lib/utils";

export function ProductsExplorer({
  products,
  categories,
}: {
  products: Product[];
  categories: Category[];
}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const prefersReducedMotion = useReducedMotion();

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, activeCategory, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter products by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors",
              activeCategory === "all"
                ? "border-navy bg-navy text-cream"
                : "border-charcoal/20 text-charcoal-soft hover:border-charcoal/40"
            )}
          >
            All Products
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              role="tab"
              aria-selected={activeCategory === c.slug}
              onClick={() => setActiveCategory(c.slug)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] transition-colors",
                activeCategory === c.slug
                  ? "border-navy bg-navy text-cream"
                  : "border-charcoal/20 text-charcoal-soft hover:border-charcoal/40"
              )}
            >
              {c.name}
            </button>
          ))}
        </div>

        <label className="relative w-full sm:w-64">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            className="w-full border border-charcoal/20 bg-white/70 px-4 py-2.5 text-sm placeholder:text-charcoal-soft/60 focus:border-navy"
          />
        </label>
      </div>

      <p className="mt-6 text-xs font-bold uppercase tracking-[0.1em] text-charcoal-soft/70">
        {filtered.length} {filtered.length === 1 ? "product" : "products"}
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory + query}
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4"
        >
          {filtered.map((product, i) => (
            <ProductCard key={product.slug} product={product} priority={i < 4} />
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="mt-16 flex flex-col items-center gap-2 text-center">
          <p className="font-display text-2xl text-charcoal">No products match your search.</p>
          <p className="text-sm text-charcoal-soft">
            Try a different term, or browse by category above.
          </p>
        </div>
      )}
    </div>
  );
}
