import { cx } from "@/lib/utils";

export function OccasionPill({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon",
        active
          ? "border-marigold bg-marigold text-maroon shadow-glow"
          : "border-gold/40 bg-cream text-ink/80 hover:border-marigold hover:text-maroon"
      )}
    >
      {label}
    </button>
  );
}
