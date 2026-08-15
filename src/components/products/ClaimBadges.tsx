import type { Product } from "@/data/products";

export function ClaimBadges({ product }: { product: Product }) {
  const claims: string[] = [];
  if (product.vegan) claims.push("Vegan");
  if (product.dairyFree && !product.vegan) claims.push("Dairy-Free");
  if (product.glutenConscious) claims.push("No Gluten-Containing Ingredients");
  if (product.nonGmo) claims.push("Non-GMO");
  claims.push("Locally Made in Minnesota");

  if (claims.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {claims.map((claim) => (
        <li
          key={claim}
          className="rounded-full border border-olive-dark/25 bg-olive-dark/[0.06] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.06em] text-olive-dark"
        >
          {claim}
        </li>
      ))}
    </ul>
  );
}
