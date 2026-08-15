// Retail partners as listed on the existing site's "Where to find us" page.
// Names, logos, and links are reproduced from that page. Logos are the
// retailers' own marks, used solely to indicate where Dino's products are
// carried (as the existing site already does).

export type Retailer = {
  name: string;
  href?: string;
  logo?: string;
  note?: string;
};

export const retailers: Retailer[] = [
  {
    name: "Mississippi Market Co-op",
    href: "https://msmarket.coop/",
    logo: "/images/retailers/mississippi-market.png",
  },
  {
    name: "Kowalski's Markets",
    href: "https://www.kowalskis.com/our-local-partners/deli-partners/phoenician-hummus",
    logo: "/images/retailers/kowalskis.png",
  },
  {
    name: "Jerry's Foods",
    href: "https://www.jerrysfoods.com/",
    logo: "/images/retailers/jerrys-foods.png",
  },
  {
    name: "Hy-Vee",
    href: "https://www.hy-vee.com/",
    logo: "/images/retailers/hy-vee.png",
  },
  {
    name: "Lunds & Byerlys",
    logo: "/images/retailers/lunds-byerlys.png",
  },
  {
    name: "Valley Natural Foods",
    href: "https://www.valleynaturalfoods.com/",
    logo: "/images/retailers/valley-natural-foods.png",
  },
  {
    name: "County Market — Hudson",
    href: "https://www.jerryscountymarket.com/stores/county-market-hudson",
    logo: "/images/retailers/county-market-fpo.png",
  },
  {
    name: "Mackenthun's",
    href: "https://mackenthuns.com/",
    logo: "/images/retailers/mackenthuns.png",
  },
  {
    name: "Radermacher's Fresh Market",
    href: "https://www.radermachers.com/",
    logo: "/images/retailers/radermachers.png",
  },
  {
    name: "Hugo's Family Marketplace",
    href: "https://www.gohugos.com/",
    logo: "/images/retailers/hugos.jpg",
  },
  {
    name: "Wedge Community Co-op",
    href: "https://wedge.coop/",
    logo: "/images/retailers/wedge-coop.png",
  },
  {
    name: "Jubilee Foods — Mound",
    href: "https://www.moundjubilee.com/",
    logo: "/images/retailers/jubilee-foods.png",
  },
];
