"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, MessageCircle, MapPin, ChevronDown } from "lucide-react";
import { Typewriter } from "@/components/Typewriter";
import { quoteWhatsAppMessage, site, whatsappUrl } from "@/data/site";

const heroSlides = [
  { src: "/photos/banners/b1.jpeg", alt: "Roadside hoarding and kiosk branding in Pune" },
  { src: "/photos/banners/b3.jpeg", alt: "Large format hoarding campaign in PCMC" },
  { src: "/photos/banners/b5.jpeg", alt: "Prime outdoor media site across Pune" },
  { src: "/photos/banners/b7.jpeg", alt: "High-traffic billboard location" },
  { src: "/photos/banners/b10.jpeg", alt: "Owned hoarding network across PCMC" },
];

const typewriterPhrases = [
  "Everywhere in Pune.",
  "On PCMC roads.",
  "On Express Highway.",
  "At every bus stop.",
  "On every gantry.",
];

export function Hero() {
  const [slide, setSlide] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setSlide((s) => (s + 1) % heroSlides.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <section
      id="top"
      className="relative isolate min-h-[calc(100dvh-7rem)] overflow-hidden bg-[#111111] text-white sm:min-h-[88vh]"
    >
      {/* Slideshow background — real site photos */}
      <div className="absolute inset-0" aria-hidden>
        <AnimatePresence mode="sync">
          <motion.div
            key={heroSlides[slide].src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          >
            <Image
              src={heroSlides[slide].src}
              alt=""
              fill
              priority={slide === 0}
              sizes="100vw"
              className={`object-cover object-center ${reduce ? "" : "hero-kenburns"}`}
            />
          </motion.div>
        </AnimatePresence>

        {/* Modern charcoal vignette — no blue tint, photos stay vivid */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 to-transparent" />
        {/* Warm brand edge accent */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#e6b800] via-[#f58220] to-[#ee3124]" />
      </div>

      <div className="relative mx-auto flex min-h-[calc(100dvh-7rem)] max-w-6xl flex-col justify-end px-4 pb-12 pt-12 sm:min-h-[88vh] sm:px-6 sm:pb-16 sm:pt-28 lg:justify-center lg:pb-20 lg:pt-32">
        <motion.div
          className="max-w-3xl"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="mb-4 inline-flex max-w-full items-center gap-2 border-l-4 border-[var(--yellow)] pl-3 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-[var(--yellow)] sm:mb-5 sm:text-sm sm:tracking-[0.18em]">
            {site.shortName} · Since {site.founded}
          </p>

          <h1 className="font-[family-name:var(--font-display)] text-[2.15rem] font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.75rem]">
            <span className="block">Your Brand.</span>
            <span className="mt-1 block min-h-[1.15em] text-[var(--yellow)] sm:mt-2">
              <Typewriter phrases={typewriterPhrases} />
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-white/90 sm:mt-5 sm:text-lg">
            120+ prime hoarding locations across PCMC, Hinjewadi, Talegaon &amp; Express
            Highway — owned sites, direct rates, full-service outdoor media.
          </p>

          <div className="mt-7 flex flex-col gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-3">
            <a
              href="#catalogue"
              className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm bg-[var(--yellow)] px-5 py-3.5 text-sm font-bold text-[var(--navy)] transition-transform hover:translate-y-[-2px] hover:bg-[var(--yellow-soft)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              View Our Locations
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a
              href={whatsappUrl(quoteWhatsAppMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-sm border border-white/45 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <MessageCircle className="size-4 shrink-0" aria-hidden />
              Get a Quote
            </a>
          </div>
        </motion.div>

        <motion.div
          className="mt-8 flex flex-col gap-4 border-t border-white/20 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:pt-8"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          <p className="flex items-start gap-2 text-sm text-white/85 sm:items-center">
            <MapPin className="mt-0.5 size-4 shrink-0 text-[var(--yellow)] sm:mt-0" aria-hidden />
            {site.tagline}
          </p>

          <div className="flex items-center gap-2" aria-label="Hero image slides">
            {heroSlides.map((item, i) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === slide}
                onClick={() => setSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === slide
                    ? "w-8 bg-[var(--yellow)]"
                    : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </motion.div>

        <a
          href="#services"
          className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-white/50 transition-colors hover:text-[var(--yellow)] sm:bottom-5 lg:inline-flex"
          aria-label="Scroll to services"
        >
          <ChevronDown className="size-6 animate-bounce-soft" />
        </a>
      </div>
    </section>
  );
}
