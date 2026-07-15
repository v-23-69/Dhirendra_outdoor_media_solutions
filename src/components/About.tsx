import { site } from "@/data/site";
import { images } from "@/data/images";
import { officeSlots } from "@/data/portfolio";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Reveal } from "@/components/Reveal";

export function About() {
  const officeGallery = officeSlots.filter((slot) => slot.id !== "office-people");

  return (
    <section
      id="about"
      className="scroll-mt-[6.5rem] bg-[var(--surface)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 lg:items-center">
          <Reveal>
            <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
            <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              About us
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
              Building Pune&apos;s most trusted OOH network since {site.founded}
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
              {site.about.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <div className="overflow-hidden border border-[var(--border)]">
              <PhotoSlot
                id="about-office-team"
                src={images.office.people}
                label="Dhirendra Media team at the Akurdi office"
                aspect="aspect-[4/3] sm:aspect-[16/11]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 md:grid-cols-4">
          {officeGallery.map((slot, index) => (
            <Reveal key={slot.id} delay={Math.min(index * 0.05, 0.2)} y={16}>
              <figure className="overflow-hidden border border-[var(--border)] bg-[var(--surface-muted)]">
                <PhotoSlot
                  id={slot.id}
                  src={slot.src}
                  label={slot.label}
                  aspect="aspect-[4/3]"
                  compact
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
