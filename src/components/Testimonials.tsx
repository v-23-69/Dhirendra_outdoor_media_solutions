import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-[6.5rem] bg-[var(--surface)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            Client reviews
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            Trusted by brands across Pune
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Real feedback from clients who have worked with Dhirendra Media on outdoor
            campaigns across PCMC and Pune.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6">
          {testimonials.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.1}>
              <blockquote className="relative flex h-full flex-col border border-[var(--border)] bg-[var(--surface-muted)] p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] sm:p-6">
                <Quote
                  className="absolute right-5 top-5 size-8 text-[var(--yellow)]/40 sm:right-6 sm:top-6"
                  aria-hidden
                />
                <div className="flex gap-0.5 text-[var(--yellow)]" aria-label="5 star rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" aria-hidden />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-5 border-t border-[var(--border)] pt-4">
                  <cite className="not-italic">
                    <span className="block font-[family-name:var(--font-display)] text-base font-bold text-[var(--navy)]">
                      {item.author}
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[var(--ink-muted)]">
                      {item.source}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
