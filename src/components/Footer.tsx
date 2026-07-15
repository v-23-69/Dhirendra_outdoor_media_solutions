import { BrandLogo } from "@/components/BrandLogo";
import { site } from "@/data/site";

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#catalogue", label: "Hoardings" },
  { href: "#coverage", label: "Coverage" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#campaigns", label: "Activities" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--navy)] pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-white sm:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:gap-10">
        <div>
          <a
            href="#top"
            className="inline-flex items-center gap-3"
            aria-label={site.shortName}
          >
            <BrandLogo size="footer" surface="dark" />
            <span className="font-[family-name:var(--font-display)] text-lg font-bold leading-tight">
              {site.shortName}
            </span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {site.tagline}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-white/50">
            Quick links
          </p>
          <ul className="mt-3 flex flex-col gap-2 text-sm text-white/70">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-white/50">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href={`tel:${site.contact.phoneTel}`} className="hover:text-white">
                {site.contact.phone}
              </a>
            </li>
            <li>
              <a
                href={site.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                {site.contact.instagram}
              </a>
            </li>
            <li>{site.contact.addressFull}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/50 sm:px-6">
          © 2024 {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
