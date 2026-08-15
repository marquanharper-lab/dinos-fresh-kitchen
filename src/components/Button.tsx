import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline-light" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-charcoal hover:bg-gold-dark border border-gold hover:border-gold-dark",
  secondary:
    "bg-navy text-cream hover:bg-navy-dark border border-navy hover:border-navy-dark",
  "outline-light":
    "bg-transparent text-cream border border-cream/60 hover:bg-cream hover:text-navy",
  ghost:
    "bg-transparent text-charcoal border border-charcoal/25 hover:border-charcoal",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  ...props
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2 rounded-sm px-7 py-3.5 text-sm font-bold uppercase tracking-[0.12em] transition-colors duration-200",
    variants[variant],
    className
  );

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
