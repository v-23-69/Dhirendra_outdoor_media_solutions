import { MapPin, Maximize2, Lightbulb, MessageCircle } from "lucide-react";
import { PhotoSlot } from "@/components/PhotoSlot";
import type { Hoarding } from "@/data/hoardings";
import { whatsappUrl } from "@/data/site";

/**
 * Property-listing card — compact 2-col on mobile, full detail from sm up.
 */
export function HoardingCard({ hoarding }: { hoarding: Hoarding }) {
  const statusClass =
    hoarding.availability === "Available"
      ? "bg-[var(--status-available)] text-white"
      : hoarding.availability === "Booked"
        ? "bg-[var(--status-booked)] text-white"
        : "bg-[var(--navy)] text-white";

  const enquireMessage = `Hello, I want to enquire about "${hoarding.name}" in ${hoarding.area} (${hoarding.size}, ${hoarding.type}) with Dhirendra Outdoor Media Solutions. Please share availability and final rates.`;

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-[var(--border)] bg-[var(--surface)] transition-[transform,box-shadow] duration-200 sm:hover:-translate-y-0.5 sm:hover:shadow-[var(--shadow-card)]">
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-300 sm:group-hover:scale-[1.03]">
          <PhotoSlot
            id={hoarding.photoSlot}
            src={hoarding.photoSrc}
            label={`Site photo — ${hoarding.name}`}
            aspect="aspect-[4/3] sm:aspect-[16/10]"
            compact
          />
        </div>
        <span
          className={`absolute left-1.5 top-1.5 rounded-sm px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide sm:left-3 sm:top-3 sm:px-2.5 sm:py-1 sm:text-[11px] ${statusClass}`}
        >
          {hoarding.availability === "Coming soon" ? (
            <>
              <span className="sm:hidden">Soon</span>
              <span className="hidden sm:inline">Coming soon</span>
            </>
          ) : (
            hoarding.availability
          )}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2.5 sm:gap-4 sm:p-5">
        <div>
          <div className="mb-1 flex items-start gap-1 text-[var(--ink-muted)]">
            <MapPin className="mt-0.5 size-3 shrink-0 sm:size-3.5" aria-hidden />
            <span className="text-[10px] font-medium uppercase tracking-wide sm:text-xs">
              {hoarding.area}
              <span className="hidden sm:inline">, PCMC</span>
            </span>
          </div>
          <h3 className="font-[family-name:var(--font-display)] line-clamp-2 text-[13px] font-bold leading-snug text-[var(--navy)] sm:line-clamp-none sm:text-lg">
            {hoarding.name}
          </h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-[var(--ink-soft)] sm:block">
            {hoarding.trafficNote}
          </p>
        </div>

        <dl className="grid grid-cols-1 gap-1 border-y border-[var(--border)] py-2 text-[11px] sm:grid-cols-2 sm:gap-3 sm:py-3 sm:text-sm">
          <div className="flex items-center justify-between gap-2 sm:block">
            <dt className="flex items-center gap-1 text-[10px] text-[var(--ink-muted)] sm:gap-1.5 sm:text-xs">
              <Maximize2 className="size-3 sm:size-3.5" aria-hidden />
              Size
            </dt>
            <dd className="font-semibold text-[var(--ink)]">{hoarding.size}</dd>
          </div>
          <div className="flex items-center justify-between gap-2 sm:block">
            <dt className="flex items-center gap-1 text-[10px] text-[var(--ink-muted)] sm:gap-1.5 sm:text-xs">
              <Lightbulb className="size-3 sm:size-3.5" aria-hidden />
              Type
            </dt>
            <dd className="font-semibold text-[var(--ink)]">
              <span className="sm:hidden">
                {hoarding.type === "Illuminated" ? "Lit" : "Non-lit"}
              </span>
              <span className="hidden sm:inline">{hoarding.type}</span>
            </dd>
          </div>
        </dl>

        <div className="mt-auto flex flex-col gap-2 sm:gap-3">
          <p className="font-[family-name:var(--font-display)] text-[11px] font-bold leading-snug text-[var(--navy)] sm:text-base">
            {hoarding.priceRange}
          </p>
          <a
            href={whatsappUrl(enquireMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-sm bg-[var(--whatsapp)] px-2 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-[var(--whatsapp-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)] sm:min-h-11 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            <MessageCircle className="size-3.5 shrink-0 sm:size-4" aria-hidden />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
