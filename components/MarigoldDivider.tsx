/** A torana / bandhanwar-style string divider used between major sections. */
export function MarigoldDivider({ flip = false }: { flip?: boolean }) {
  const dots = Array.from({ length: 13 });
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${flip ? "rotate-180" : ""}`}
    >
      <svg viewBox="0 0 1200 60" className="h-10 w-full" preserveAspectRatio="none">
        <path
          d="M0,4 Q600,70 1200,4"
          fill="none"
          stroke="#C9A227"
          strokeWidth="2"
          opacity="0.6"
        />
        {dots.map((_, i) => {
          const x = (1200 / (dots.length - 1)) * i;
          const t = i / (dots.length - 1);
          const y = 4 + Math.sin(t * Math.PI) * 34;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 2 === 0 ? 7 : 5}
              fill={i % 2 === 0 ? "#F59E1B" : "#D6336C"}
              opacity="0.9"
            />
          );
        })}
      </svg>
    </div>
  );
}
