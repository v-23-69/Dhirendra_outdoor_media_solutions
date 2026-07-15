import { PhotoSlot } from "@/components/PhotoSlot";
import { activitySlots, wishSlots } from "@/data/portfolio";

export function CampaignGallery() {
  return (
    <section
      id="campaigns"
      className="scroll-mt-[6.5rem] bg-[var(--surface)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Activities &amp; creatives
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            On-ground work &amp; festive campaigns
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            From team activities and field operations to Diwali wishes and seasonal brand
            creatives — we bring brands to life beyond the hoarding frame.
          </p>
        </div>

        <div className="mt-10">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--navy)] sm:text-xl">
            Team activities &amp; events
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {activitySlots.map((slot) => (
              <figure
                key={slot.id}
                className="overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)]"
              >
                <PhotoSlot
                  id={slot.id}
                  src={slot.src}
                  label={slot.label}
                  aspect="aspect-[16/10]"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <figcaption className="border-t border-[var(--border)] px-4 py-3 text-sm text-[var(--ink-soft)]">
                  {slot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-10 sm:mt-12">
          <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[var(--navy)] sm:text-xl">
            Festive wishes &amp; campaign creatives
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {wishSlots.map((slot) => (
              <figure
                key={slot.id}
                className="overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)]"
              >
                <PhotoSlot
                  id={slot.id}
                  src={slot.src}
                  label={slot.label}
                  aspect="aspect-square"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                <figcaption className="border-t border-[var(--border)] px-3 py-2 text-xs text-[var(--ink-muted)] sm:text-sm">
                  {slot.label}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
