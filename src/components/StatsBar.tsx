"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";

function parseStat(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: value };
  return { target: Number(match[1]), suffix: match[2] };
}

function CountUp({ value }: { value: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const { target, suffix } = parseStat(value);
  const [n, setN] = useState(reduce ? target : 0);

  useEffect(() => {
    if (!inView || reduce) {
      setN(target);
      return;
    }

    let frame = 0;
    const duration = 1100;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setN(Math.round(target * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, reduce]);

  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  );
}

export function StatsBar() {
  return (
    <section
      aria-label="Company statistics"
      className="border-y border-[var(--border)] bg-[var(--navy)] text-white"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
        {site.stats.map((stat, index) => (
          <div
            key={stat.label}
            className="group flex flex-col items-center justify-center bg-[var(--navy)] px-4 py-6 text-center transition-colors hover:bg-[var(--navy-deep)] sm:px-6 sm:py-8"
            style={{ transitionDelay: `${index * 40}ms` }}
          >
            <p className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--yellow)] sm:text-4xl lg:text-5xl">
              <CountUp value={stat.value} />
            </p>
            <p className="mt-2 max-w-[10rem] text-xs font-medium leading-snug text-white/75 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
