import { Phone, MessageCircle, MapPin, Clock, AtSign } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { GoogleMap } from "@/components/GoogleMap";
import { quoteWhatsAppMessage, site, whatsappUrl } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-[6.5rem] bg-[var(--surface-muted)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Contact
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            Let&apos;s plan your next campaign
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Call, WhatsApp, or visit our Akurdi office. We&apos;ll share location options,
            rates, and campaign ideas for your brand.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-3">
            <a
              href={`tel:${site.contact.phoneTel}`}
              className="flex min-h-[4.5rem] items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--navy)] sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[var(--navy)] text-white sm:size-12">
                <Phone className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  Phone
                </span>
                <span className="mt-1 block break-words font-[family-name:var(--font-display)] text-xl font-bold text-[var(--navy)] sm:text-2xl">
                  {site.contact.phone}
                </span>
              </span>
            </a>

            <a
              href={whatsappUrl(quoteWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[4.5rem] items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--whatsapp)] sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[var(--whatsapp)] text-white sm:size-12">
                <MessageCircle className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  WhatsApp
                </span>
                <span className="mt-1 block font-[family-name:var(--font-display)] text-lg font-bold text-[var(--navy)] sm:text-xl">
                  Message on WhatsApp
                </span>
                <span className="mt-1 block text-sm text-[var(--ink-soft)]">
                  {site.contact.phone}
                </span>
              </span>
            </a>

            <a
              href={site.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[4.5rem] items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--navy)] sm:gap-4 sm:p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-[var(--navy)] text-white sm:size-12">
                <AtSign className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                  Instagram
                </span>
                <span className="mt-1 block font-[family-name:var(--font-display)] text-lg font-bold text-[var(--navy)] sm:text-xl">
                  {site.contact.instagram}
                </span>
              </span>
            </a>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <MapPin className="mt-0.5 size-5 shrink-0 text-[var(--accent-ink)]" aria-hidden />
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    Office
                  </p>
                  <div className="mt-2 mb-2">
                    <BrandLogo size="inline" />
                  </div>
                  <address className="not-italic text-sm leading-relaxed text-[var(--ink)]">
                    {site.contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>
              <div className="flex items-start gap-3 border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
                <Clock className="mt-0.5 size-5 shrink-0 text-[var(--accent-ink)]" aria-hidden />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                    Office hours
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink)]">
                    {site.contact.hours.weekdays}
                  </p>
                  <p className="mt-1 text-sm text-[var(--ink-soft)]">
                    {site.contact.hours.sunday}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface)]">
            <GoogleMap className="aspect-[4/3] w-full min-h-[18rem] sm:min-h-[24rem] lg:min-h-full lg:h-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
