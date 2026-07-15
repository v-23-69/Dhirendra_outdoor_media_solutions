import Image from "next/image";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { locationCards } from "@/data/portfolio";

export function Portfolio() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-[6.5rem] bg-[var(--surface-muted)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Portfolio
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            Our Hoarding Locations
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Some of our prime sites across Pune — 120+ owned hoarding locations spanning
            PCMC, Hinjewadi, Talegaon and the Express Highway corridor.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {locationCards.map((card, index) => (
            <Reveal key={card.id} delay={Math.min((index % 3) * 0.06, 0.18)} y={22}>
              <article className="group relative aspect-[16/11] overflow-hidden rounded-lg">
                <Image
                  src={card.src}
                  alt={`${card.name} — outdoor media locations`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                  <div>
                    <div className="flex items-center gap-1.5 text-[var(--yellow)]">
                      <MapPin className="size-4 shrink-0" aria-hidden />
                      <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                        {card.name}
                      </h3>
                    </div>
                    <p className="mt-1 font-[family-name:var(--font-display)] text-sm font-semibold text-white/90">
                      <span className="text-[var(--yellow)]">{card.medias}</span> medias
                    </p>
                  </div>
                  <span className="translate-y-1 rounded-sm bg-[var(--yellow)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--navy)] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    View
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
