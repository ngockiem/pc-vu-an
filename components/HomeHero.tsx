"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { HERO_SLIDES } from "@/lib/data";
import { cn } from "@/lib/utils";

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, [paused]);

  const slide = HERO_SLIDES[active];

  function prev() {
    setActive((i) => (i - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }

  function next() {
    setActive((i) => (i + 1) % HERO_SLIDES.length);
  }

  return (
    <section
      aria-label="Khuyến mãi nổi bật"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-light-surface py-4 sm:py-gutter-lg border-b border-light-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin">
        <div className="relative rounded-lg overflow-hidden bg-deep-navy border border-dark-outline min-h-[360px] sm:min-h-[420px] lg:min-h-[460px] flex items-end sm:items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={slide.id === 0}
                quality={82}
                sizes="(max-width: 1280px) 100vw, 1280px"
                referrerPolicy="no-referrer"
                className="object-cover object-center sm:object-right"
              />
              {/* Bottom gradient on mobile to keep subject visible in upper 65-70%; left gradient on desktop */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/70 to-transparent sm:bg-gradient-to-r sm:from-deep-navy sm:via-deep-navy/85 sm:to-deep-navy/15"
              />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 w-full max-w-2xl px-5 pb-6 pt-32 sm:px-gutter-xl sm:py-section-sm lg:pl-section-lg flex flex-col items-start gap-2.5 sm:gap-gutter-md">
            <span className="border-l-2 border-tech-cyan pl-2.5 font-label text-[11px] sm:text-label-md tracking-wider uppercase text-tech-cyan">
              {slide.eyebrow}
            </span>

            {slide.id === 0 ? (
              <h1 className="font-headline text-[24px] leading-[1.2] sm:text-headline-md lg:text-headline-lg text-pure-white tracking-tight">
                {slide.titleLine1}
                <br className="hidden sm:block" />{" "}
                <span className="text-tech-cyan">{slide.titleHighlight}</span>
              </h1>
            ) : (
              <h2 className="font-headline text-[24px] leading-[1.2] sm:text-headline-md lg:text-headline-lg text-pure-white tracking-tight">
                {slide.titleLine1}
                <br className="hidden sm:block" />{" "}
                <span className="text-tech-cyan">{slide.titleHighlight}</span>
              </h2>
            )}

            <p className="hidden sm:block font-body text-body-md lg:text-body-lg text-dark-on-surface-variant max-w-lg">
              {slide.description}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-gutter-md pt-1">
              <Link
                href={slide.primaryCta.href}
                className="inline-flex items-center px-4 sm:px-gutter-lg py-2 sm:py-2.5 rounded-DEFAULT bg-electric-blue text-pure-white font-body text-label-md sm:text-label-lg hover:bg-dark-primary-container transition-colors"
              >
                {slide.primaryCta.label}
              </Link>
              {slide.secondaryCta && (
                <Link
                  href={slide.secondaryCta.href}
                  className="inline-flex items-center px-4 sm:px-gutter-lg py-2 sm:py-2.5 rounded-DEFAULT border border-dark-outline bg-deep-navy/80 text-pure-white font-body text-label-md sm:text-label-lg hover:border-tech-cyan transition-colors"
                >
                  {slide.secondaryCta.label}
                </Link>
              )}
            </div>

            {slide.meta && (
              <div className="hidden sm:flex flex-wrap items-center gap-gutter-md pt-1 font-label text-label-sm text-dark-on-surface-variant">
                {slide.meta.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-gutter-md">
                    {idx > 0 && <span className="text-dark-outline">•</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            aria-label="Banner trước"
            onClick={prev}
            className="hidden sm:flex z-20 absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-navy/80 border border-dark-outline text-pure-white hover:bg-electric-blue transition-colors items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Banner tiếp theo"
            onClick={next}
            className="hidden sm:flex z-20 absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-deep-navy/80 border border-dark-outline text-pure-white hover:bg-electric-blue transition-colors items-center justify-center"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Thumbnail / Indicator Bar */}
        <div className="mt-3 sm:mt-gutter-md grid grid-cols-3 gap-2 sm:gap-gutter-sm">
          {HERO_SLIDES.map((s) => {
            const isCurrent = s.id === active;
            return (
              <button
                key={s.id}
                type="button"
                aria-label={`Xem banner: ${s.thumbTitle}`}
                onClick={() => setActive(s.id)}
                className={cn(
                  "flex items-center gap-gutter-sm p-2 sm:p-gutter-sm rounded-DEFAULT bg-pure-white text-left transition-colors overflow-hidden",
                  isCurrent
                    ? "border-2 border-electric-blue"
                    : "border border-light-outline-variant hover:border-electric-blue/60"
                )}
              >
                <div className="hidden sm:block relative w-14 h-9 rounded overflow-hidden shrink-0">
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    loading="lazy"
                    quality={60}
                    sizes="56px"
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-body text-[12px] sm:text-label-lg text-light-on-surface truncate">
                    {s.thumbTitle}
                  </p>
                  <p className="hidden md:block font-label text-label-sm text-light-on-surface-variant truncate">
                    {s.thumbSubtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
