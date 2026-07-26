export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export const tintClasses = {
  marigold: {
    bg: "bg-marigold/10",
    text: "text-marigold",
    ring: "ring-marigold/30",
    solid: "bg-marigold",
  },
  festive: {
    bg: "bg-festive/10",
    text: "text-festive",
    ring: "ring-festive/30",
    solid: "bg-festive",
  },
  leaf: {
    bg: "bg-leaf/10",
    text: "text-leaf",
    ring: "ring-leaf/30",
    solid: "bg-leaf",
  },
  haldi: {
    bg: "bg-haldi/20",
    text: "text-[#8a6d00]",
    ring: "ring-haldi/40",
    solid: "bg-haldi",
  },
  maroon: {
    bg: "bg-maroon/10",
    text: "text-maroon",
    ring: "ring-maroon/30",
    solid: "bg-maroon",
  },
} as const;

export type Tint = keyof typeof tintClasses;
