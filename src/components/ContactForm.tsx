"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("company_website")) {
      setStatus("success");
      return;
    }

    setStatus("loading");
    try {
      // TODO: point this at your form backend — e.g. a Formspree endpoint:
      // await fetch("https://formspree.io/f/xxxxxxx", {
      //   method: "POST",
      //   body: data,
      //   headers: { Accept: "application/json" },
      // });
      await new Promise((resolve) => setTimeout(resolve, 700));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-olive-dark/30 bg-olive-dark/[0.06] p-8 text-center">
        <h3 className="font-display text-2xl text-charcoal">Message sent.</h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
          Thanks for reaching out — we&apos;ll get back to you as soon as we can.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
            First Name <span className="text-tomato">*</span>
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
            Last Name <span className="text-tomato">*</span>
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
          Email <span className="text-tomato">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="subject" className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
          Subject <span className="text-tomato">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
          Message <span className="text-tomato">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-tomato">
          Something went wrong sending your message. Please try again, or email{" "}
          <a href="mailto:hello@dinosphoenician.com" className="underline">
            hello@dinosphoenician.com
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-charcoal-soft/80">
          We respect your privacy — your information is only used to respond to your message.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-charcoal transition-colors hover:bg-gold-dark disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Submit"}
        </button>
      </div>
    </form>
  );
}
