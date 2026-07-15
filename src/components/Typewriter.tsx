"use client";

import { useEffect, useState } from "react";

type TypewriterProps = {
  phrases: string[];
  className?: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
};

export function Typewriter({
  phrases,
  className = "",
  typingSpeed = 55,
  deletingSpeed = 35,
  pauseMs = 1800,
}: TypewriterProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setText(phrases[0] ?? "");
      return;
    }

    const current = phrases[phraseIndex] ?? "";

    if (!deleting && text === current) {
      const pause = window.setTimeout(() => setDeleting(true), pauseMs);
      return () => window.clearTimeout(pause);
    }

    if (deleting && text === "") {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
      return;
    }

    const delay = deleting ? deletingSpeed : typingSpeed;
    const tick = window.setTimeout(() => {
      setText((prev) =>
        deleting
          ? current.slice(0, Math.max(0, prev.length - 1))
          : current.slice(0, prev.length + 1)
      );
    }, delay);

    return () => window.clearTimeout(tick);
  }, [text, deleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className={className} aria-live="polite">
      {text}
      <span className="typewriter-caret" aria-hidden>
        |
      </span>
    </span>
  );
}
