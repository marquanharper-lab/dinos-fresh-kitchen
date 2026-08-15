"use client";

import { useState, type FormEvent } from "react";
import { categories } from "@/data/products";

const businessTypes = [
  "Grocery / Retail Store",
  "Co-op",
  "Restaurant / Food Service",
  "Distributor",
  "Specialty / Gourmet Shop",
  "Other",
];

const volumes = [
  "Under 50 units / month",
  "50–200 units / month",
  "200–500 units / month",
  "500+ units / month",
  "Not sure yet",
];

type Status = "idle" | "loading" | "success" | "error";

export function WholesaleForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots tend to fill every field.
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
      <div
        role="status"
        className="border border-olive-dark/30 bg-olive-dark/[0.06] p-8 text-center"
      >
        <h3 className="font-display text-2xl text-charcoal">Thank you for reaching out.</h3>
        <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
          We&apos;ve received your wholesale inquiry and will follow up shortly at the email or
          phone number you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-6" noValidate>
      {/* Honeypot field — hidden from real visitors, visible to bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input
          type="text"
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Business / Company Name" name="company" required autoComplete="organization" />
        <Field label="Contact Name" name="name" required autoComplete="name" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Email" name="email" type="email" required autoComplete="email" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>

      <Field label="City & State" name="location" required autoComplete="address-level2" />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
            Business Type
          </label>
          <select
            name="business_type"
            required
            defaultValue=""
            className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
          >
            <option value="" disabled>
              Select one
            </option>
            {businessTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
            Estimated Volume
          </label>
          <select
            name="volume"
            defaultValue=""
            className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
          >
            <option value="" disabled>
              Select one
            </option>
            {volumes.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
          Products of Interest
        </legend>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {categories.map((c) => (
            <label key={c.slug} className="flex items-center gap-2 text-sm text-charcoal-soft">
              <input
                type="checkbox"
                name="products_of_interest"
                value={c.name}
                className="h-4 w-4 border-charcoal/30 accent-navy"
              />
              {c.name}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
          Preferred Contact Method
        </legend>
        <div className="flex gap-6">
          <label className="flex items-center gap-2 text-sm text-charcoal-soft">
            <input
              type="radio"
              name="contact_method"
              value="Email"
              defaultChecked
              className="h-4 w-4 border-charcoal/30 accent-navy"
            />
            Email
          </label>
          <label className="flex items-center gap-2 text-sm text-charcoal-soft">
            <input
              type="radio"
              name="contact_method"
              value="Phone"
              className="h-4 w-4 border-charcoal/30 accent-navy"
            />
            Phone
          </label>
        </div>
      </fieldset>

      <div>
        <label htmlFor="message" className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
          Tell us about your business (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
          placeholder="Store type, number of locations, timeline — anything that helps us prepare."
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-tomato">
          Something went wrong sending your inquiry. Please try again, or email{" "}
          <a href="mailto:hello@dinosphoenician.com" className="underline">
            hello@dinosphoenician.com
          </a>
          .
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-sm text-xs leading-relaxed text-charcoal-soft/80">
          We use your information only to respond to this inquiry — we never sell or share it.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center rounded-sm bg-gold px-8 py-3.5 text-sm font-bold uppercase tracking-[0.12em] text-charcoal transition-colors hover:bg-gold-dark disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Submit Inquiry"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs font-bold uppercase tracking-[0.1em] text-charcoal">
        {label}
        {required && <span className="text-tomato"> *</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="w-full border border-charcoal/20 bg-white/70 px-4 py-3 text-sm focus:border-navy"
      />
    </div>
  );
}
