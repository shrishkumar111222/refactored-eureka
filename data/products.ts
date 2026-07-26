export interface Product {
  id: string;
  slug: string;
  name: string;
  shortLine: string;
  categorySlug: string;
  occasionSlugs: string[];
  icon: string;
  tint: "marigold" | "festive" | "leaf" | "haldi" | "maroon";
  bestseller?: boolean;
  // Present-but-optional so a real catalogue/CMS can populate them later.
  // Left undefined here — no prices are shown or invented in this build.
  price?: number;
  sku?: string;
  stock?: number;
}

export const products: Product[] = [
  {
    id: "p1",
    slug: "diwali-delight-hamper",
    name: "Diwali Delight Hamper",
    shortLine: "Dry fruits, sweets and a diya set in festive packaging.",
    categorySlug: "gift-hampers",
    occasionSlugs: ["diwali", "housewarming"],
    icon: "🎁",
    tint: "marigold",
    bestseller: true,
  },
  {
    id: "p2",
    slug: "rakhi-love-combo",
    name: "Rakhi Love Combo",
    shortLine: "A handpicked rakhi paired with a small sweets box.",
    categorySlug: "rakhi-festive-decor",
    occasionSlugs: ["raksha-bandhan"],
    icon: "🪔",
    tint: "haldi",
    bestseller: true,
  },
  {
    id: "p3",
    slug: "fresh-bloom-bouquet",
    name: "Fresh Bloom Bouquet",
    shortLine: "A seasonal bouquet, wrapped and ready to gift.",
    categorySlug: "fresh-flowers",
    occasionSlugs: ["birthday", "anniversary", "wedding"],
    icon: "💐",
    tint: "leaf",
    bestseller: true,
  },
  {
    id: "p4",
    slug: "wedding-shagun-set",
    name: "Wedding Shagun Set",
    shortLine: "Traditional shagun envelope with a small keepsake.",
    categorySlug: "wedding-gifting",
    occasionSlugs: ["wedding"],
    icon: "💍",
    tint: "festive",
  },
  {
    id: "p5",
    slug: "office-diwali-box",
    name: "Office Diwali Box",
    shortLine: "A neat, presentable box built for bulk office orders.",
    categorySlug: "corporate-gifts",
    occasionSlugs: ["diwali", "corporate"],
    icon: "💼",
    tint: "maroon",
    bestseller: true,
  },
  {
    id: "p6",
    slug: "personalised-photo-frame",
    name: "Personalised Photo Frame",
    shortLine: "Custom-printed frame for birthdays and anniversaries.",
    categorySlug: "personalised-gifts",
    occasionSlugs: ["birthday", "anniversary"],
    icon: "🖼️",
    tint: "marigold",
  },
  {
    id: "p7",
    slug: "mithai-treasure-box",
    name: "Mithai Treasure Box",
    shortLine: "An assortment box of traditional sweets.",
    categorySlug: "chocolates-sweets",
    occasionSlugs: ["diwali", "housewarming", "corporate"],
    icon: "🍬",
    tint: "festive",
  },
  {
    id: "p8",
    slug: "puja-thali-set",
    name: "Puja Thali Set",
    shortLine: "A complete thali set for festive rituals at home.",
    categorySlug: "puja-festive-essentials",
    occasionSlugs: ["diwali", "housewarming"],
    icon: "🕉️",
    tint: "leaf",
  },
  {
    id: "p9",
    slug: "anniversary-rose-basket",
    name: "Anniversary Rose Basket",
    shortLine: "A basket arrangement for milestone celebrations.",
    categorySlug: "fresh-flowers",
    occasionSlugs: ["anniversary"],
    icon: "🌹",
    tint: "leaf",
  },
  {
    id: "p10",
    slug: "housewarming-essentials-hamper",
    name: "Housewarming Essentials Hamper",
    shortLine: "A practical, welcoming hamper for a new home.",
    categorySlug: "gift-hampers",
    occasionSlugs: ["housewarming"],
    icon: "🎁",
    tint: "marigold",
  },
  {
    id: "p11",
    slug: "birthday-surprise-box",
    name: "Birthday Surprise Box",
    shortLine: "A mixed box of small treats and a handwritten note card.",
    categorySlug: "gift-hampers",
    occasionSlugs: ["birthday"],
    icon: "🎂",
    tint: "festive",
  },
  {
    id: "p12",
    slug: "corporate-hamper-classic",
    name: "Corporate Hamper Classic",
    shortLine: "A formal hamper suited to client and team gifting.",
    categorySlug: "corporate-gifts",
    occasionSlugs: ["corporate"],
    icon: "💼",
    tint: "maroon",
  },
];

export function getProductsByOccasion(occasionSlug: string | null): Product[] {
  if (!occasionSlug) return products;
  return products.filter((p) => p.occasionSlugs.includes(occasionSlug));
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getBestsellers(): Product[] {
  return products.filter((p) => p.bestseller);
}
