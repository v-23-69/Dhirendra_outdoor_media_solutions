"use client";

import { useMemo, useState } from "react";
import { HoardingCard } from "@/components/HoardingCard";
import { Reveal } from "@/components/Reveal";
import { hoardings } from "@/data/hoardings";

const areas = ["All", ...Array.from(new Set(hoardings.map((h) => h.area))).sort()];
const statuses = ["All", "Available", "Booked", "Coming soon"] as const;

export function HoardingCatalogue() {
  const [area, setArea] = useState("All");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");

  const filtered = useMemo(() => {
    return hoardings.filter((h) => {
      const areaOk = area === "All" || h.area === area;
      const statusOk = status === "All" || h.availability === status;
      return areaOk && statusOk;
    });
  }, [area, status]);

  return (
    <section
      id="catalogue"
      className="scroll-mt-[6.5rem] bg-[var(--surface-muted)] py-14 sm:scroll-mt-24 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <div className="mb-3 h-1 w-10 bg-[var(--yellow)]" aria-hidden />
            <p className="font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-ink)]">
              Hoarding catalogue
            </p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] font-bold tracking-tight text-[var(--navy)] sm:text-4xl">
              Boards available across PCMC
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-soft)] sm:text-base">
              Browse like a property listing — photo, size, type, rate band, and WhatsApp
              enquiry. Rates are indicative; final quotes depend on duration and mounting.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="text-sm font-medium text-[var(--ink-muted)]">
              Showing <span className="font-bold text-[var(--navy)]">{filtered.length}</span> of{" "}
              {hoardings.length} boards
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-7 space-y-4 sm:mt-8">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              Area
            </p>
            <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
              <div
                className="flex w-max gap-2 sm:w-auto sm:flex-wrap"
                role="group"
                aria-label="Filter by area"
              >
                {areas.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setArea(item)}
                    className={`min-h-10 shrink-0 rounded-sm border px-3.5 py-2 text-sm font-medium transition-colors ${
                      area === item
                        ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--navy)] hover:text-[var(--navy)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
              Availability
            </p>
            <div className="-mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0">
              <div
                className="flex w-max gap-2 sm:w-auto sm:flex-wrap"
                role="group"
                aria-label="Filter by availability"
              >
                {statuses.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setStatus(item)}
                    className={`min-h-10 shrink-0 rounded-sm border px-3.5 py-2 text-sm font-medium transition-colors ${
                      status === item
                        ? "border-[var(--navy)] bg-[var(--navy)] text-white"
                        : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-soft)] hover:border-[var(--navy)] hover:text-[var(--navy)]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {filtered.length === 0 ? (
          <p className="mt-10 border border-dashed border-[var(--border)] bg-[var(--surface)] px-5 py-10 text-center text-sm text-[var(--ink-soft)] sm:mt-12 sm:px-6 sm:py-12 sm:text-base">
            No boards match these filters. Try another area or clear availability.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((hoarding, index) => (
              <Reveal key={hoarding.id} delay={Math.min((index % 4) * 0.05, 0.2)} y={20}>
                <HoardingCard hoarding={hoarding} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
