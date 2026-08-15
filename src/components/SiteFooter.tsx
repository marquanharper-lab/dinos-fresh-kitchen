import Image from "next/image";
import Link from "next/link";
import { Container } from "./Container";
import { NewsletterForm } from "./NewsletterForm";
import { footerNav, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy text-cream">
      <Container className="grid gap-12 py-16 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Image
            src="/images/brand/logo-horizontal.png"
            alt="Dino's Mediterranean Fresh"
            width={200}
            height={50}
            className="h-11 w-auto object-contain brightness-0 invert"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/75">
            {site.description}
          </p>
          <div className="mt-6 flex items-center gap-5">
            <a
              href={site.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold uppercase tracking-[0.08em] text-cream/85 hover:text-gold"
            >
              Facebook
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-bold uppercase tracking-[0.08em] text-cream/85 hover:text-gold"
            >
              Instagram
            </a>
          </div>
        </div>

        {footerNav.map((group) => (
          <nav key={group.heading} aria-label={group.heading}>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
              {group.heading}
            </h3>
            <ul className="flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-cream/85 hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-gold-light">
            Stay in the Loop
          </h3>
          <p className="mb-4 text-sm text-cream/75">
            Sign up with your email address to receive news and updates.
          </p>
          <NewsletterForm />
          <p className="mt-3 text-xs text-cream/50">We respect your privacy.</p>
          <p className="mt-6 text-sm">
            <a href={`mailto:${site.email}`} className="text-cream/85 hover:text-cream">
              {site.email}
            </a>
          </p>
        </div>
      </Container>

      <div className="border-t border-cream/15">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>Family-owned in Minnesota since {site.founded}.</p>
        </Container>
      </div>
    </footer>
  );
}
