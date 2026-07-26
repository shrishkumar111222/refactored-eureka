import Image from "next/image";
import type { Tint } from "@/lib/utils";

/**
 * Stand-in artwork used everywhere a real product/shop photo would go.
 * Swap by pointing `src` at a real photo in /public/images once the
 * client supplies photography — see README.md.
 */
export function PlaceholderImage({
  tint,
  icon,
  alt,
  className,
  priority,
  sizes,
}: {
  tint: Tint;
  icon: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <div className={`relative overflow-hidden bg-cream ${className ?? ""}`}>
      <Image
        src={`${basePath}/images/placeholders/${tint}.svg`}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes ?? "(max-width: 768px) 100vw, 400px"}
        className="object-cover"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center text-5xl drop-shadow-sm"
      >
        {icon}
      </span>
    </div>
  );
}
