"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Short, branded loading screen. Disappears as soon as the window has
 * finished loading (with a small minimum so it doesn't just flash), and
 * skips itself entirely for reduced-motion visitors.
 */
export function PageLoader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [skip, setSkip] = useState(false);

  useEffect(() => {
    // Reduced-motion and "already seen this session" are only knowable on
    // the client, so this mount-time check has to live in an effect rather
    // than be derived during render.
    if (prefersReducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only bootstrap check, see comment above
      setSkip(true);
      return;
    }

    // Don't show the loader on client-side route changes — sessionStorage
    // flags the first paint of this browsing session only.
    if (sessionStorage.getItem("dinos-loaded")) {
      setSkip(true);
      return;
    }

    const minimumTimer = window.setTimeout(() => setVisible(false), 900);
    const onLoad = () => setVisible(false);

    if (document.readyState === "complete") {
      window.setTimeout(() => setVisible(false), 500);
    } else {
      window.addEventListener("load", onLoad);
    }

    sessionStorage.setItem("dinos-loaded", "1");

    return () => {
      window.clearTimeout(minimumTimer);
      window.removeEventListener("load", onLoad);
    };
  }, [prefersReducedMotion]);

  if (skip) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-navy"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <svg
              width="56"
              height="56"
              viewBox="0 0 56 56"
              fill="none"
              className="text-gold"
            >
              <circle cx="28" cy="28" r="27" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
              <motion.path
                d="M14 40h28M17 40V24l11-8 11 8v16M21 40V27M28 40V27M35 40V27"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            </svg>
            <span className="font-display text-lg tracking-[0.2em] text-cream uppercase">
              Dino&apos;s
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
