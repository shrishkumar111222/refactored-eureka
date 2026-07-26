import Link from "next/link";
import { business } from "@/config/business";
import { getCategories } from "@/data";
import { MarigoldDivider } from "./MarigoldDivider";

export function Footer() {
  const categories = getCategories();

  return (
    <footer className="bg-maroon text-cream/90">
      <div className="bg-cream">
        <MarigoldDivider />
      </div>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-bold text-cream">{business.name}</p>
          {business.tagline && <p className="mt-1 text-sm text-cream/70">{business.tagline}</p>}
          <address className="mt-4 space-y-1 text-sm not-italic text-cream/80">
            <p>{business.address}</p>
            <p>
              {business.city}, {business.state}
            </p>
            <p>
              <a href={`tel:${business.phoneE164}`} className="hover:text-haldi">
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${business.email}`} className="hover:text-haldi">
                {business.email}
              </a>
            </p>
          </address>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-haldi">Categories</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:text-haldi">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-haldi">Hours</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {business.hours.map((h) => (
              <li key={h.days} className="flex justify-between gap-4">
                <span>{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-haldi">More</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>
              <Link href="/contact" className="hover:text-haldi">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-haldi">
                Privacy Policy
              </Link>
            </li>
            <li>
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-haldi">
                Get Directions
              </a>
            </li>
            {business.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-haldi">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10 py-4 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} {business.legalName}. All rights reserved.
      </div>
    </footer>
  );
}
