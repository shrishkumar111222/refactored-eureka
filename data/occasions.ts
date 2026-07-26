export interface Occasion {
  slug: string;
  label: string;
}

export const occasions: Occasion[] = [
  { slug: "diwali", label: "Diwali" },
  { slug: "raksha-bandhan", label: "Raksha Bandhan" },
  { slug: "wedding", label: "Wedding" },
  { slug: "birthday", label: "Birthday" },
  { slug: "anniversary", label: "Anniversary" },
  { slug: "housewarming", label: "Housewarming" },
  { slug: "corporate", label: "Corporate" },
];

export type BudgetBand = "budget" | "popular" | "premium";

export const budgetBands: { slug: BudgetBand; label: string; note: string }[] = [
  {
    slug: "budget",
    label: "Budget",
    note: "A thoughtful hamper without stretching the budget.",
  },
  {
    slug: "popular",
    label: "Popular",
    note: "Our most-asked-for combination — good for most occasions.",
  },
  {
    slug: "premium",
    label: "Premium",
    note: "A generous, statement hamper for someone special.",
  },
];
