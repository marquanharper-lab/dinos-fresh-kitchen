"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "./Container";
import { primaryNav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-[background-color,box-shadow,padding] duration-300",
        scrolled || menuOpen
          ? "bg-cream/95 shadow-[0_1px_0_0_rgba(33,29,24,0.08)] backdrop-blur-sm"
          : "bg-cream/0"
      )}
    >
      <Container className="flex items-center justify-between gap-4">
        <Link
          href="/"
          className={cn(
            "relative flex items-center py-3 transition-[height] duration-300",
            scrolled ? "h-14" : "h-20"
          )}
          aria-label="Dino's Fresh Kitchen — home"
        >
          <Image
            src="/images/brand/logo-horizontal.png"
            alt="Dino's Mediterranean Fresh"
            width={220}
            height={56}
            priority
            className={cn(
              "w-auto object-contain transition-all duration-300",
              scrolled ? "h-9" : "h-12"
            )}
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {primaryNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-2 text-sm font-bold uppercase tracking-[0.08em] text-charcoal transition-colors hover:text-navy",
                  active && "text-navy"
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-gold transition-transform duration-300",
                    active && "scale-x-100"
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/wholesale"
            className="inline-flex items-center justify-center rounded-sm border border-navy bg-navy px-5 py-2.5 text-sm font-bold uppercase tracking-[0.08em] text-cream transition-colors hover:bg-navy-dark"
          >
            Wholesale Inquiries
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="relative z-10 flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="h-[2px] w-6 bg-charcoal"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="h-[2px] w-6 bg-charcoal"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="h-[2px] w-6 bg-charcoal"
          />
        </button>
      </Container>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-charcoal/10 bg-cream lg:hidden"
          >
            <Container className="flex flex-col gap-1 py-6">
              {primaryNav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.35 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block border-b border-charcoal/10 py-4 font-display text-2xl text-charcoal"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * primaryNav.length, duration: 0.35 }}
                className="mt-5 flex flex-col gap-3"
              >
                <Link
                  href="/wholesale"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center rounded-sm bg-navy px-5 py-3.5 text-sm font-bold uppercase tracking-[0.08em] text-cream"
                >
                  Wholesale Inquiries
                </Link>
                <div className="flex items-center gap-5 pt-2">
                  <a
                    href={site.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold uppercase tracking-[0.08em] text-charcoal-soft"
                  >
                    Facebook
                  </a>
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold uppercase tracking-[0.08em] text-charcoal-soft"
                  >
                    Instagram
                  </a>
                </div>
              </motion.div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
