export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string; // emoji used on the placeholder art until real photos are supplied
  tint: "marigold" | "festive" | "leaf" | "haldi" | "maroon";
}

export const categories: Category[] = [
  {
    slug: "gift-hampers",
    name: "Gift Hampers",
    description: "Curated hampers for every festival and milestone.",
    icon: "🎁",
    tint: "marigold",
  },
  {
    slug: "fresh-flowers",
    name: "Fresh Flowers",
    description: "Bouquets, garlands and wedding décor florals.",
    icon: "🌸",
    tint: "leaf",
  },
  {
    slug: "chocolates-sweets",
    name: "Chocolates & Sweets",
    description: "Boxed chocolates and traditional mithai gifting.",
    icon: "🍬",
    tint: "festive",
  },
  {
    slug: "rakhi-festive-decor",
    name: "Rakhi & Festive Décor",
    description: "Rakhis, toranas, diyas and festive home décor.",
    icon: "🪔",
    tint: "haldi",
  },
  {
    slug: "wedding-gifting",
    name: "Wedding Gifting",
    description: "Trousseau packing, return gifts and shagun sets.",
    icon: "💍",
    tint: "festive",
  },
  {
    slug: "corporate-gifts",
    name: "Corporate Gifts",
    description: "Bulk festival gifting for offices and teams.",
    icon: "💼",
    tint: "maroon",
  },
  {
    slug: "personalised-gifts",
    name: "Personalised Gifts",
    description: "Customised photo frames, mugs and keepsakes.",
    icon: "🖼️",
    tint: "marigold",
  },
  {
    slug: "puja-festive-essentials",
    name: "Puja & Festive Essentials",
    description: "Thalis, idols and essentials for festive rituals.",
    icon: "🕉️",
    tint: "leaf",
  },
];
