import { Search, MessageSquare, FileCheck, Megaphone } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Search,
    title: "Pick a location",
    body: "Browse the catalogue or tell us your target area — Wakad IT traffic, Chinchwad market, Bhosari MIDC, and so on.",
  },
  {
    step: "02",
    icon: MessageSquare,
    title: "Enquire on WhatsApp or call",
    body: "Share your brand, campaign dates and preferred board size. We confirm live availability the same day where possible.",
  },
  {
    step: "03",
    icon: FileCheck,
    title: "Confirm rate & artwork",
    body: "You get a clear quote for the booking period. Send print-ready creative or ask us to coordinate printing and mounting.",
  },
  {
    step: "04",
    icon: Megaphone,
    title: "Board goes live",
    body: "We schedule mounting, share site photos after installation, and keep you informed through the campaign period.",
  },
];

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-[6.5rem] bg-[var(--surface-muted)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
          <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
            How it works
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
            Book outdoor media in four clear steps
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
            Built for local businesses, builders, education brands, retail and
            campaigns that need outdoor presence without a long agency process.
          </p>
        </div>

        <ol className="mt-8 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {steps.map((item, index) => (
            <li
              key={item.step}
              className="relative flex flex-col border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5"
            >
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--yellow)] sm:text-3xl">
                  {item.step}
                </span>
                {index < steps.length - 1 && (
                  <span
                    className="hidden h-px w-8 bg-[var(--border)] lg:block"
                    aria-hidden
                  />
                )}
              </div>
              <div className="mt-4 flex size-10 items-center justify-center rounded-sm bg-[var(--navy)] text-white sm:mt-5">
                <item.icon className="size-5" aria-hidden />
              </div>
              <h3 className="mt-3 font-[family-name:var(--font-display)] text-base font-bold text-[var(--navy)] sm:mt-4 sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--ink-soft)]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
