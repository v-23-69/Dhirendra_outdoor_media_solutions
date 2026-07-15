import { Network, MapPinned, Wrench, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";

const points = [
  {
    icon: Network,
    title: "Owned Network",
    body: "We own 120+ sites, no middlemen, better rates — direct access to prime outdoor inventory across Pune.",
  },
  {
    icon: MapPinned,
    title: "Prime Locations",
    body: "High-traffic zones handpicked for maximum eyeballs — PCMC, Hinjewadi, Talegaon, Express Highway and more.",
  },
  {
    icon: Wrench,
    title: "Full-Service",
    body: "From creative design to installation and maintenance — one team handles your entire outdoor campaign.",
  },
  {
    icon: MapPin,
    title: "Local Experts",
    body: "7+ years in Pune/PCMC — we know where your audience is and which stretch delivers the best visibility.",
  },
];

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="scroll-mt-[6.5rem] bg-[var(--surface-muted)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Why choose us
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            Why brands choose Dhirendra Media
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            A registered Pvt. Ltd. with an owned OOH network, local expertise, and
            end-to-end campaign support — built for brands that want results, not runaround.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-6">
          {points.map((point, index) => (
            <Reveal key={point.title} delay={Math.min(index * 0.08, 0.24)}>
              <div className="flex h-full gap-3.5 border border-[var(--border)] bg-[var(--surface)] p-4 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-[var(--navy)]/25 sm:gap-4 sm:p-5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-[var(--navy)] text-[var(--yellow)] sm:size-11">
                  <point.icon className="size-5" aria-hidden />
                </div>
                <div className="min-w-0">
                  <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[var(--navy)] sm:text-lg">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                    {point.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
