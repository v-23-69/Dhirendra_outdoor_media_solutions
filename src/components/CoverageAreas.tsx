import { MapPin } from "lucide-react";
import { GoogleMap } from "@/components/GoogleMap";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export function CoverageAreas() {
  return (
    <section
      id="coverage"
      className="scroll-mt-[6.5rem] bg-[var(--surface)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Coverage
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            120+ hoardings across Pune &amp; beyond
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Our owned network spans PCMC, Pune city, Hinjewadi, Talegaon, Express Highway,
            and key commercial zones — ask us about availability in your target area.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-2.5">
            {site.coverage.map((area) => (
              <li key={area}>
                <span className="inline-flex items-center gap-2 rounded-sm border border-[var(--border)] bg-[var(--surface-muted)] px-3.5 py-2 text-sm font-semibold text-[var(--navy)] transition-colors hover:border-[var(--navy)] hover:bg-[var(--surface)] sm:px-4 sm:py-2.5">
                  <MapPin className="size-3.5 shrink-0 text-[var(--accent-ink)]" aria-hidden />
                  {area}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.15} className="mt-10 overflow-hidden border border-[var(--border)] sm:mt-12">
          <GoogleMap />
        </Reveal>
        <p className="mt-3 text-xs text-[var(--ink-muted)] sm:text-sm">
          Office: {site.contact.addressFull}
        </p>
      </div>
    </section>
  );
}
