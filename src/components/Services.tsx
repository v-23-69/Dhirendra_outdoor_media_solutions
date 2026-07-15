import { services } from "@/data/services";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-[6.5rem] bg-[var(--surface-muted)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Services
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            Complete outdoor & brand solutions
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            From hoardings and gantries to kiosks, bus shelters, events, and digital
            marketing — one partner for your entire campaign.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {services.map((service, index) => (
            <Reveal key={service.id} delay={Math.min(index * 0.06, 0.3)}>
              <article className="flex h-full flex-col border border-[var(--border)] bg-[var(--surface)] p-5 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--navy)]/30 hover:shadow-[var(--shadow-card)] sm:p-6">
                <div className="flex size-11 items-center justify-center rounded-sm bg-[var(--navy)] text-[var(--yellow)]">
                  <service.icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-[family-name:var(--font-display)] text-base font-bold leading-snug text-[var(--navy)] sm:text-lg">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                  {service.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
