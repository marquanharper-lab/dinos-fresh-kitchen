"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Container } from "../Container";
import { Button } from "../Button";

const heroProducts = [
  { slug: "original-hummus", name: "Original Hummus" },
  { slug: "roasted-red-pepper-hummus", name: "Roasted Red Pepper Hummus" },
  { slug: "roasted-garlic-hummus", name: "Roasted Garlic Hummus" },
  { slug: "tzatziki", name: "Tzatziki Yogurt & Cucumber Sauce" },
  { slug: "garlic-herb-feta-dip", name: "Garlic & Herb Creamy Feta Dip" },
  { slug: "stuffed-grape-leaves", name: "Stuffed Grape Leaves" },
].map((p) => ({ ...p, image: `/images/products/${p.slug}.png` }));

function HeroProductCarousel() {
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % heroProducts.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, paused]);

  const active = heroProducts[index];

  return (
    <div
      className="relative h-full w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={active.slug}
          initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94, y: -12 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={active.image}
            alt={`Dino's ${active.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, 80vw"
            className="object-contain drop-shadow-[0_35px_60px_rgba(0,0,0,0.45)]"
          />
        </motion.div>
      </AnimatePresence>

      {!prefersReducedMotion && (
        <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 gap-2">
          {heroProducts.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show ${p.name}`}
              aria-current={i === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-gold" : "w-1.5 bg-cream/30 hover:bg-cream/50"
              }`}
            />
          ))}
        </div>
      )}

      <div aria-live="polite" className="sr-only">
        Now showing {active.name}
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const jarY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 90]);
  const bgY = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [0, 40]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-navy">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <Image
          src="/images/brand/hero-mezze-spread.jpg"
          alt=""
          fill
          priority
          className="object-cover opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/85 to-navy" />
      </motion.div>

      <Container className="relative grid min-h-[86svh] items-center gap-10 py-28 lg:grid-cols-[1.05fr_0.95fr] lg:py-32">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-gold-light"
          >
            Family-Owned Since 1975 · Minnesota
          </motion.p>

          <h1 className="font-display text-balance text-5xl leading-[1.05] text-cream sm:text-6xl lg:text-[4rem]">
            Mediterranean hummus & dips, crafted for every table.
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-6 max-w-md text-lg leading-relaxed text-cream/80"
          >
            Authentic Greek recipes, simple ingredients, and a family kitchen
            that&apos;s been perfecting Mediterranean flavor since 1975 —
            ready to supply grocers, distributors, and food-service partners.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href="/wholesale" variant="primary">
              Become a Wholesale Partner
            </Button>
            <Button href="/products" variant="outline-light">
              Explore Our Products
            </Button>
          </motion.div>
        </div>

        <motion.div
          style={{ y: jarY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
        >
          <div className="absolute inset-0 rounded-full bg-gold/20 blur-3xl" />
          <HeroProductCarousel />
        </motion.div>
      </Container>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
}
