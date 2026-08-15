// Verified business information sourced from the existing dinosfreshkitchen.com
// (Dino's Phoenician Foods). Do not invent facts here — every field must trace
// back to content that actually exists on the source site.

export const site = {
  name: "Dino's Fresh Kitchen",
  legalName: "Dino's Mediterranean Fresh",
  shortName: "Dino's",
  tagline: "Authentic Mediterranean flavor, from our family to yours",
  domain: "dinosfreshkitchen.com",
  url: "https://dinosfreshkitchen.com",
  founded: 1975,
  founders: "Dino and Vona Adamidis",
  originStory:
    "Founded by Dino and Vona Adamidis in 1975, Dino's Mediterranean Fresh began as a small festival stand inspired by traditional Greek recipes. What started as a family passion has grown into a trusted name in Mediterranean food — rooted in heritage, crafted with care, and made to bring people together through great flavor.",
  madeIn: "Minnesota",
  madeInLine: "Locally crafted in Minnesota since 1975.",
  email: "hello@dinosphoenician.com",
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61567176215609",
    instagram: "https://www.instagram.com/dinosfresh/",
  },
  description:
    "Dino's is a family-owned Mediterranean brand rooted in tradition, quality, and authentic flavor. Inspired by Greek recipes passed down through generations, our hummus, tzatziki, and spreads are crafted with care using simple, high-quality ingredients.",
  availability:
    "Dino's hummus, dips, sauces, and spreads are available at select grocery stores, co-ops, and specialty retailers throughout the Midwest and beyond. Product availability may vary by location.",
} as const;

export const primaryNav = [
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Where to Find Us", href: "/find-us" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = [
  {
    heading: "Company",
    links: [
      { label: "About Dino's", href: "/about" },
      { label: "Our Products", href: "/products" },
      { label: "Where to Find Us", href: "/find-us" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    heading: "Business",
    links: [
      { label: "Wholesale Inquiries", href: "/wholesale" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
] as const;

// Real customer reviews as published on the existing site's product pages.
export const testimonials = [
  {
    quote:
      "After discovering Dino's I will never go anywhere else for my Mediterranean food needs! Everything I've tried here is absolutely delicious and made of high quality ingredients - couldn't ask for anything better. Service is very friendly and the owner Doug is a great guy. The hummus particularly is to die for - Jalapeño being my favorite flavor. Do yourself a favor and try it, you won't regret it! You'd also be supporting a small business",
    name: "Maxwell Brown",
  },
  {
    quote:
      "The most delicious, creamiest Hummus in Minnesota!….by far! By using a special recipe of fresh Chickpeas, and adding some amazing spices, Dino's has an amazing selection of fresh and very flavorful Hummus products. This is a MUST buy for your family and a great Holiday Host/Hostess gift….which they will love!",
    name: "Kathy W.",
  },
  {
    quote:
      "This is the best Hummus we have ever had. Our whole family enjoyed it; literally gone right after we opened it. The spreads were so tasty too. I highly recommend trying. The Spicy Giardiniera was our fav. 10 out of 10!",
    name: "Rachel Scarrella",
  },
] as const;

// FAQ content as published on the existing site.
export const faqs = [
  {
    question: "Where can I find Dino's products?",
    answer:
      "Dino's hummus, dips, sauces, and spreads are available at select grocery stores, co-ops, and specialty retailers throughout the Midwest and beyond. Product availability may vary by location. For the most up-to-date list of retailers, visit our Where to Find Us page.",
  },
  {
    question: "Where are Dino's hummus, dips, and sauces & spreads produced?",
    answer:
      "All Dino's hummus, dips, sauces, and spreads are proudly produced in Minnesota. We use trusted processes and carefully selected ingredients to ensure every product meets our standards for freshness, quality, and authentic Mediterranean flavor.",
  },
  {
    question: "How long has Dino's been making Mediterranean foods?",
    answer:
      "Founded by Dino and Vona Adamidis in 1975, Dino's Mediterranean Fresh began as a small festival stand inspired by traditional Greek recipes. What started as a family passion has grown into a trusted name in Mediterranean food — rooted in heritage, crafted with care, and made to bring people together through great flavor.",
  },
] as const;
