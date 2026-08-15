// Product catalog data sourced directly from the existing dinosfreshkitchen.com
// product pages. Ingredients, allergens, and sizes are reproduced verbatim from
// the source site. Where the source site's own product page had inconsistent or
// duplicated content (noted inline), unverifiable fields are simply omitted
// rather than invented.

export type Category = {
  slug: string;
  name: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "hummus",
    name: "Hummus",
    description:
      "Smooth, authentic Greek-style hummus made with creamy chickpeas, 100% extra virgin olive oil, and premium tahini.",
  },
  {
    slug: "dips-sauces-spreads",
    name: "Dips, Sauces & Spreads",
    description:
      "Tzatziki and creamy feta dips crafted in traditional Mediterranean style — cool, rich, and full of character.",
  },
  {
    slug: "grape-leaves",
    name: "Grape Leaves",
    description: "Hand-rolled stuffed grape leaves, a Mediterranean classic.",
  },
];

export type Product = {
  slug: string;
  name: string;
  category: string; // Category slug
  eyebrow?: string;
  tagline: string;
  description: string;
  craftedWithCare?: string;
  ingredientsIntro?: string;
  ingredients?: string;
  contains?: string;
  warning?: string;
  size: string;
  image: string;
  imageAlt: string;
  vegan?: boolean;
  dairyFree?: boolean;
  glutenConscious?: boolean; // "made with no gluten-containing ingredients" (not a certified GF claim)
  nonGmo?: boolean;
  verifiedDetail: boolean; // false = source product page content was incomplete/inconsistent
};

export const products: Product[] = [
  // ---------------- HUMMUS ----------------
  {
    slug: "original-hummus",
    name: "Original Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "A velvety, Mediterranean classic — simple, pure, unforgettable",
    description:
      "Dino's® Authentic Mediterranean Hummus delivers a rich, smooth, and satisfying taste rooted in traditional Mediterranean flavors. Crafted with creamy chickpeas, 100% extra virgin olive oil, and premium tahini, our hummus is made to elevate everything from casual snacking to full meals.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care. Cooked using trusted processes that protect freshness and flavor.",
    ingredientsIntro:
      "At Dino's, we believe great flavor starts with simple, high-quality ingredients. Our Original Hummus is crafted using a traditional Mediterranean recipe that delivers a smooth texture and authentic taste in every bite.",
    ingredients:
      "Chickpeas, water, sesame tahini, extra virgin olive oil, lemon juice, sea salt, citric acid, garlic, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/original-hummus.png",
    imageAlt:
      "Container of Dino's Mediterranean Fresh Authentic Hummus Tahini, Original flavor, with a yellow lid",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },
  {
    slug: "roasted-red-pepper-hummus",
    name: "Roasted Red Pepper Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "A rich roasted twist on a Mediterranean classic",
    description:
      "Dino's® Authentic Mediterranean Hummus delivers a rich, smooth, and satisfying taste rooted in traditional Mediterranean flavors, blended with sweet, smoky roasted red peppers for a bold yet balanced flavor.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Roasted Red Pepper Hummus is crafted using a traditional Mediterranean recipe, blended with sweet, smoky roasted red peppers for a bold yet balanced flavor.",
    ingredients:
      "Chickpeas, roasted red peppers, sesame tahini, diced red peppers, water, extra virgin olive oil, citric acid, lemon juice, garlic, sea salt, rosemary extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/roasted-red-pepper-hummus.png",
    imageAlt:
      "Container of Dino's Mediterranean Fresh Authentic Hummus Tahini with Roasted Red Pepper flavor",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },
  {
    slug: "roasted-garlic-hummus",
    name: "Roasted Garlic Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "Slow-roasted garlic meets smooth Mediterranean tradition",
    description:
      "Dino's® Authentic Mediterranean Hummus delivers a rich, smooth, and satisfying taste rooted in traditional Mediterranean flavors, featuring slow-roasted garlic for a warm, savory depth of flavor.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Roasted Garlic Hummus is crafted using a traditional Mediterranean recipe, featuring slow-roasted garlic for a warm, savory depth of flavor.",
    ingredients:
      "Chickpeas, water, sesame tahini, extra virgin olive oil, roasted garlic, lemon juice, sea salt, citric acid, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/roasted-garlic-hummus.png",
    imageAlt:
      "Container of Dino's Mediterranean Fresh Authentic Hummus Tahini with Roasted Garlic flavor",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },
  {
    slug: "spicy-giardiniera-hummus",
    name: "Spicy Giardiniera Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "A fiery blend of spice and tradition",
    description:
      "Dino's® Authentic Mediterranean Hummus blended with a bold vegetable medley for a zesty, savory heat and satisfying crunch.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Spicy Giardiniera Hummus is crafted using a traditional Mediterranean recipe, blended with a bold vegetable medley for a zesty, savory heat and satisfying crunch.",
    ingredients:
      "Chickpeas, sesame tahini, water, vegetable medley (red peppers, cauliflower, carrots, celery, olive, onion), garlic, lemon juice, extra virgin olive oil, citric acid, sea salt, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/spicy-giardiniera-hummus.png",
    imageAlt:
      "Top view of a yellow container of Dino's Mediterranean Fresh Authentic Hummus Tahini with Spicy Giardiniera flavor",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },
  {
    slug: "lemon-hummus",
    name: "Lemon Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "Bright citrus with smooth Mediterranean balance",
    description:
      "Dino's® Authentic Mediterranean Hummus enhanced with fresh-squeezed lemon juice for a bright, clean citrus finish.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Lemon Hummus is crafted using a traditional Mediterranean recipe, enhanced with fresh-squeezed lemon juice for a bright, clean citrus finish.",
    ingredients:
      "Chickpeas, sesame tahini, water, extra virgin olive oil, fresh squeezed lemon juice, citric acid, sea salt, garlic, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/lemon-hummus.png",
    imageAlt: "Container of Dino's Mediterranean Fresh Authentic Hummus Tahini, Lemon flavor",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },
  {
    slug: "jalapeno-hummus",
    name: "Jalapeño Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "Bright heat with smooth Mediterranean balance",
    description:
      "Dino's® Authentic Mediterranean Hummus blended with fresh jalapeño for a bright, balanced kick of heat.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Jalapeño Hummus is crafted using a traditional Mediterranean recipe, blended with fresh jalapeño for a bright, balanced kick of heat.",
    ingredients:
      "Chickpeas, sesame tahini, water, jalapeño, extra virgin olive oil, citric acid, garlic, sea salt, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/jalapeno-hummus.png",
    imageAlt: "Container of Dino's Mediterranean Fresh Authentic Hummus Tahini, Jalapeño flavor",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },
  {
    slug: "tuscan-five-pepper-hummus",
    name: "Tuscan Five Pepper Hummus",
    category: "hummus",
    eyebrow: "Hummus",
    tagline: "Layered pepper heat with Tuscan Mediterranean depth",
    description:
      "Dino's® Authentic Mediterranean Hummus featuring a bold blend of roasted peppers and spices for layered heat and rich Tuscan depth.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our hummus is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Tuscan Five Pepper Hummus is crafted using a traditional Mediterranean recipe, featuring a bold blend of roasted peppers and spices for layered heat and rich Tuscan depth.",
    ingredients:
      "Chickpeas, sesame tahini, water, roasted red peppers (red peppers, water, salt, citric acid), chipotle pepper, pepperoncini, extra virgin olive oil, white and black pepper, lemon juice, citric acid, garlic, sea salt, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/tuscan-five-pepper-hummus.png",
    imageAlt: "Container of Dino's Mediterranean Fresh Authentic Hummus Tahini, Tuscan Five Pepper flavor",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    nonGmo: true,
    verifiedDetail: true,
  },

  // ---------------- DIPS, SAUCES & SPREADS ----------------
  {
    slug: "tzatziki",
    name: "Tzatziki Yogurt & Cucumber Sauce",
    category: "dips-sauces-spreads",
    eyebrow: "Sauce",
    tagline: "Fresh, cool flavor rooted in tradition",
    description:
      "Dino's® Tzatziki Yogurt & Cucumber Sauce delivers a cool, creamy, and refreshing taste rooted in traditional Mediterranean cuisine. Crafted with rich Greek yogurt, crisp cucumber, fresh garlic, and extra virgin olive oil, this classic sauce brings bright, balanced flavor to everything from dipping and drizzling to spreading and marinating.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our tzatziki sauce is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Tzatziki Yogurt & Cucumber Sauce is crafted using a traditional Mediterranean recipe, combining creamy yogurt with fresh cucumber and garlic for a cool, refreshing finish.",
    ingredients:
      "Greek and whole milk yogurt (Grade A pasteurized milk, cream, milk protein concentrate, active bacterial culture), cucumber, sour cream (cream, culture), Grade A whole milk, extra virgin olive oil, garlic (fresh and granulated), lemon juice, sea salt, spices, rowanberry extract, modified starch.",
    contains: "Milk",
    size: "10 oz",
    image: "/images/products/tzatziki.png",
    imageAlt: "Container of Dino's Tzatziki Yogurt & Cucumber Sauce",
    vegan: false,
    dairyFree: false,
    glutenConscious: undefined,
    nonGmo: undefined,
    verifiedDetail: true,
  },
  {
    slug: "garlic-herb-feta-dip",
    name: "Garlic & Herb Creamy Feta Dip",
    category: "dips-sauces-spreads",
    eyebrow: "Feta Dip",
    tagline: "Bold garlic and herb, wrapped in creamy feta",
    description:
      "Dino's® Garlic & Herb Feta Dip delivers a rich, creamy, and savory taste inspired by classic Mediterranean flavors. Crafted with feta cheese, yogurt, cream cheese, fresh garlic, and herbs, this dip offers bold flavor with a smooth, spreadable texture.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our feta dip is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Garlic & Herb Feta Dip is crafted using a traditional Mediterranean-inspired recipe, blending creamy cheeses with garlic and herbs for a bold yet balanced finish.",
    ingredients:
      "Feta cheese (pasteurized milk, cheese culture, enzymes), yogurt (Grade A pasteurized milk, cream, milk protein concentrate, active bacterial culture), cream cheese (pasteurized milk and cream, cheese culture, salt, carob bean gum and/or guar gum), extra virgin olive oil, granulated garlic, granulated onion, salt, rowanberry extract, herbs and spices.",
    contains: "Milk",
    size: "10 oz",
    image: "/images/products/garlic-herb-feta-dip.png",
    imageAlt: "Container of Dino's Creamy Feta Dip, Garlic & Herb flavor",
    vegan: false,
    dairyFree: false,
    verifiedDetail: true,
  },
  {
    slug: "olive-tapenade-feta-dip",
    name: "Olive Tapenade Creamy Feta Dip",
    category: "dips-sauces-spreads",
    eyebrow: "Feta Dip",
    tagline: "Deep olive flavor with rich character",
    description:
      "Dino's® Olive Tapenade Feta Dip delivers a bold, savory, and richly Mediterranean taste inspired by classic olive tapenade. Crafted with creamy feta cheese, smooth dairy, and a blend of green and Kalamata olives, this dip offers a briny depth of flavor with a smooth, spreadable finish.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our feta dip is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Olive Tapenade Feta Dip is crafted using a Mediterranean-inspired recipe, blending creamy cheeses with bold olives for a rich, savory finish.",
    ingredients:
      "Feta cheese (pasteurized milk, cheese culture, enzymes), sour cream, cream cheese (pasteurized milk and cream, cheese culture, salt, carob bean gum and/or guar gum), water, extra virgin olive oil, green olive, Kalamata olive, garlic, onion, rowanberry extract, spices.",
    contains: "Sesame, Milk",
    warning: "May contain pits or pit fragments.",
    size: "10 oz",
    image: "/images/products/olive-tapenade-feta-dip.png",
    imageAlt: "Container of Dino's Creamy Feta Dip, Olive Tapenade flavor",
    vegan: false,
    dairyFree: false,
    verifiedDetail: true,
  },
  {
    slug: "roasted-red-pepper-feta-dip",
    name: "Roasted Red Pepper Creamy Feta Dip",
    category: "dips-sauces-spreads",
    eyebrow: "Feta Dip",
    tagline: "Smoky roasted flavor with rich character",
    description:
      "Dino's® Roasted Red Pepper Feta Dip delivers a smoky, creamy, and savory taste inspired by bold Mediterranean flavors. Crafted with rich feta cheese, smooth dairy, and roasted red peppers, this dip offers a balanced blend of tangy and sweet with a smooth, spreadable texture.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our feta dip is made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Roasted Red Pepper Feta Dip is crafted using a Mediterranean-inspired recipe, blending creamy cheeses with sweet, smoky roasted red peppers for a rich and satisfying finish.",
    ingredients:
      "Feta cheese (pasteurized milk, cheese culture, enzymes), sour cream (cream, culture), cream cheese (pasteurized milk and cream, cheese culture, salt, carob bean gum and/or guar gum), extra virgin olive oil, roasted red peppers, rowanberry extract, citric acid, garlic, spices.",
    contains: "Milk",
    size: "10 oz",
    image: "/images/products/roasted-red-pepper-feta-dip.png",
    imageAlt: "Container of Dino's Creamy Feta Dip, Roasted Red Pepper flavor",
    vegan: false,
    dairyFree: false,
    verifiedDetail: true,
  },
  {
    slug: "moroccan-black-bean-dip",
    name: "Moroccan Black Bean Dip",
    category: "dips-sauces-spreads",
    eyebrow: "All Natural",
    tagline: "Part of Dino's Dips, Sauces & Spreads line",
    description:
      "Moroccan Black Bean Dip is part of Dino's Dips, Sauces & Spreads line. Full ingredient and allergen details weren't available from the source listing at review time — reach out for a current spec sheet.",
    size: "10 oz",
    image: "/images/products/moroccan-black-bean-dip.png",
    imageAlt: "Container of Dino's Moroccan Black Bean Dip",
    verifiedDetail: false,
  },
  {
    slug: "baba-ghanouj",
    name: "Roasted Eggplant Dip (Baba Ghanouj)",
    category: "dips-sauces-spreads",
    eyebrow: "Authentic",
    tagline: "Smoky, smooth, unmistakably Mediterranean",
    description:
      "Dino's® Roasted Eggplant Dip (Baba Ghanouj) delivers a smooth, smoky, and savory taste rooted in classic Mediterranean tradition. Crafted with roasted eggplant, sesame tahini, and extra virgin olive oil, this dip offers rich depth of flavor with a silky, spreadable texture.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our dips are made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Roasted Eggplant Dip is crafted using a traditional Mediterranean recipe, allowing the natural smokiness of roasted eggplant to shine.",
    ingredients: "Roasted eggplant, sesame tahini, extra virgin olive oil, citric acid, sea salt, garlic, rowanberry extract, spices.",
    contains: "Sesame",
    size: "10 oz",
    image: "/images/products/baba-ghanouj.png",
    imageAlt: "Container of Dino's Roasted Eggplant Dip (Baba Ghanouj)",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    verifiedDetail: true,
  },

  // ---------------- GRAPE LEAVES ----------------
  {
    slug: "stuffed-grape-leaves",
    name: "Stuffed Grape Leaves (Dolmas)",
    category: "grape-leaves",
    eyebrow: "All Natural",
    tagline: "Tender, savory, unmistakably Mediterranean",
    description:
      "Dino's® Stuffed Grape Leaves deliver a bright, savory, and comforting taste rooted in classic Mediterranean tradition. Hand-rolled grape leaves are filled with seasoned rice, onion, and spices, then gently cooked to create a tender texture and balanced, herb-forward flavor.",
    craftedWithCare:
      "At Dino's, quality comes first. We carefully evaluate every ingredient we use to ensure our stuffed grape leaves are made with integrity, consistency, and care.",
    ingredientsIntro:
      "Our Stuffed Grape Leaves are crafted using a traditional Mediterranean recipe that highlights simple ingredients and time-honored preparation.",
    ingredients: "Grape leaves (rice, vine leaves, onion, soy oil, salt, spices, citric acid).",
    contains: "Soy",
    size: "8 oz",
    image: "/images/products/stuffed-grape-leaves.png",
    imageAlt: "Container of Dino's Stuffed Grape Leaves (Dolmas)",
    vegan: true,
    dairyFree: true,
    glutenConscious: true,
    verifiedDetail: true,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((p) => p.category === categorySlug);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getRelatedProducts(product: Product, count = 3) {
  return products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, count);
}
