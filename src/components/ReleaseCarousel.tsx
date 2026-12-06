"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Release } from "@/lib/releases";
import YouTubeEmbed from "./YouTubeEmbed";
import StreamingLinks from "./StreamingLinks";

// A main player (the selected release) with a scrollable filmstrip of every
// release below it — released and upcoming together, newest first. The
// filmstrip only appears once there's more than one entry; with just one
// release there's nothing to scroll through yet.
export default function ReleaseCarousel({ releases }: { releases: Release[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  // Whether the filmstrip is scrolled to either end; an arrow shows on a side
  // that still has songs past it. Both start true, so no arrow shows before
  // the strip has been measured (or when every song already fits).
  const strip = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);
  const measure = useCallback(() => {
    const el = strip.current;
    if (!el) return;
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft >= el.scrollWidth - el.clientWidth - 1);
  }, []);
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    // Calls measure once when it starts observing, then on every resize.
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, releases.length]);
  const scrollStrip = (direction: -1 | 1) => {
    const el = strip.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: reduce ? "auto" : "smooth" });
  };
  const active = releases[activeIndex];

  if (!active) return null;

  return (
    <div>
      <p className="font-body text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
        {active.status === "upcoming" ? "Upcoming" : "Current release"}
      </p>
      <h2 className="mt-2 font-display text-2xl text-cream-100 sm:text-3xl">{active.title}</h2>
      <p className="mt-1 font-body text-sm text-cream-300/70">{active.dateLabel}</p>

      <div className="mt-5">
        {active.youtubeId ? (
          <YouTubeEmbed youtubeId={active.youtubeId} title={active.title} />
        ) : active.cover ? (
          <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-night-600/50 bg-night-950/60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.cover}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-2xl"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={active.cover}
              alt={`${active.title} cover art`}
              className="relative h-full w-auto object-contain"
            />
          </div>
        ) : (
          <div className="flex aspect-video items-center justify-center rounded-xl border border-night-600/50 bg-night-950/60">
            <p className="font-body text-sm italic text-cream-300/60">Coming soon.</p>
          </div>
        )}
      </div>

      <StreamingLinks links={active.links} />

      {active.description && (
        <p className="mt-5 font-body text-cream-300">{active.description}</p>
      )}

      {releases.length > 1 && (
        <div className="relative mt-10">
          <div
            ref={strip}
            onScroll={measure}
            className="flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            style={{ scrollSnapType: "x proximity" }}
          >
            {releases.map((release, i) => (
              <button
                key={release.slug}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-current={i === activeIndex}
                style={{ scrollSnapAlign: "start" }}
                className={`w-36 shrink-0 text-left transition-opacity sm:w-40 ${
                  i === activeIndex ? "" : "opacity-55 hover:opacity-90"
                }`}
              >
                <div
                  className={`aspect-video overflow-hidden rounded-lg border bg-night-800 ${
                    i === activeIndex ? "border-gold-400" : "border-night-600/50"
                  }`}
                >
                  {release.youtubeId ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`https://i.ytimg.com/vi/${release.youtubeId}/hqdefault.jpg`}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : release.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={release.cover} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="font-body text-[10px] uppercase tracking-[0.15em] text-cream-300/50">
                        Upcoming
                      </span>
                    </div>
                  )}
                </div>
                <p className="mt-1.5 truncate font-body text-xs text-cream-200">{release.title}</p>
              </button>
            ))}
          </div>
          {!atStart && <StripArrow side="left" onClick={() => scrollStrip(-1)} />}
          {!atEnd && <StripArrow side="right" onClick={() => scrollStrip(1)} />}
        </div>
      )}
    </div>
  );
}

// An arrow over each edge of the filmstrip, only for a mouse or trackpad
// (pointer-fine): the strip's scrollbar is hidden, so with 20+ songs a mouse
// had no way across. Touch screens swipe, so they don't get the arrows.
function StripArrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  const left = side === "left";
  return (
    <div
      className={`pointer-events-none absolute inset-y-0 hidden w-20 items-start from-night-900 via-night-900/70 to-transparent pointer-fine:flex ${
        left ? "left-0 justify-start bg-linear-to-r" : "right-0 justify-end bg-linear-to-l"
      }`}
    >
      <button
        type="button"
        onClick={onClick}
        aria-label={left ? "Scroll songs left" : "Scroll songs right"}
        className="pointer-events-auto mt-[22px] flex h-9 w-9 items-center justify-center rounded-full border border-gold-400/60 bg-night-900/90 text-gold-400 shadow-lg shadow-night-950/60 transition-colors hover:border-gold-300 hover:text-gold-300 sm:mt-[27px]"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d={left ? "M15 18l-6-6 6-6" : "M9 6l6 6-6 6"} />
        </svg>
      </button>
    </div>
  );
}
