export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "text-center" : "text-left"}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-festive">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-3xl font-bold text-maroon sm:text-4xl">{title}</h2>
      <div
        className={`mt-3 h-[3px] w-16 rounded-full bg-gold ${align === "center" ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
      {subtitle && <p className="mt-4 max-w-2xl text-ink/80">{subtitle}</p>}
    </div>
  );
}
