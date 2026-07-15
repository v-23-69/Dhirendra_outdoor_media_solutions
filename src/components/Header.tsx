"use client";

import { useState } from "react";
import { Menu, Phone, MessageCircle, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { quoteWhatsAppMessage, site, whatsappUrl } from "@/data/site";

const links = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#catalogue", label: "Hoardings" },
  { href: "#coverage", label: "Coverage" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-[var(--navy)] text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6 sm:text-sm">
          <p className="hidden truncate text-white/80 min-[420px]:block">
            {site.tagline}
          </p>
          <p className="truncate text-white/80 min-[420px]:hidden">Pune · PCMC</p>
          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <a
              href={`tel:${site.contact.phoneTel}`}
              className="inline-flex min-h-9 items-center gap-1.5 font-medium text-white hover:text-[var(--yellow)]"
            >
              <Phone className="size-3.5" aria-hidden />
              <span className="hidden sm:inline">{site.contact.phone}</span>
              <span className="sm:hidden">Call</span>
            </a>
            <a
              href={whatsappUrl(quoteWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-9 items-center gap-1.5 font-medium text-[var(--yellow)] hover:text-white"
            >
              <MessageCircle className="size-3.5" aria-hidden />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:h-[5.25rem] sm:px-6">
          <a
            href="#top"
            className="flex min-w-0 items-center"
            aria-label={`${site.shortName} — home`}
          >
            <BrandLogo size="nav" priority />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-sm px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--navy)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={whatsappUrl(quoteWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-sm bg-[var(--yellow)] px-3.5 py-2.5 text-sm font-bold text-[var(--navy)] transition-colors hover:bg-[var(--yellow-soft)] md:inline-flex"
            >
              <MessageCircle className="size-4" aria-hidden />
              Get a Quote
            </a>
            <button
              type="button"
              className="inline-flex size-11 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--navy)] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-b border-[var(--border)] bg-[var(--surface)] px-4 py-3 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="flex flex-col gap-0.5">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-sm px-3 py-3.5 text-base font-medium text-[var(--ink)] active:bg-[var(--surface-muted)]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="grid grid-cols-2 gap-2 pt-3">
              <a
                href={`tel:${site.contact.phoneTel}`}
                className="flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[var(--navy)] px-3 py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                <Phone className="size-4" aria-hidden />
                Call
              </a>
              <a
                href={whatsappUrl(quoteWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[var(--whatsapp)] px-3 py-3 text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
