"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [email, setEmail] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      // TODO: replace with your Formspree endpoint (or preferred form backend).
      // e.g. await fetch("https://formspree.io/f/xxxxxxx", { method: "POST", body: JSON.stringify({ email }), headers: { "Content-Type": "application/json", Accept: "application/json" } });
      await new Promise((resolve) => setTimeout(resolve, 500));
      setStatus("success");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="text-sm text-gold-light">Thank you! You&apos;re on the list.</p>;
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-2 sm:flex-row sm:gap-0">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email address"
        className="w-full min-w-0 border border-cream/30 bg-transparent px-4 py-3 text-sm text-cream placeholder:text-cream/50 focus:border-gold sm:w-64"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="whitespace-nowrap border border-gold bg-gold px-5 py-3 text-sm font-bold uppercase tracking-[0.08em] text-charcoal transition-colors hover:bg-gold-dark disabled:opacity-60"
      >
        {status === "loading" ? "Signing up…" : "Sign Up"}
      </button>
      {status === "error" && (
        <p className="mt-2 text-xs text-tomato sm:hidden">Something went wrong — please try again.</p>
      )}
    </form>
  );
}
