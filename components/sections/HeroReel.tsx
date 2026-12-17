"use client";

import { useEffect, useRef, useState } from "react";
import { videos, type VideoKey } from "@/data/media";

type Chapter = { video: VideoKey; label: string; text: string };

type Props = {
  chapters: Chapter[];
  labels: { pause: string; play: string };
  /** Seconds per chapter. */
  duration?: number;
};

/**
 * Background reel for the home hero: production chapters cross-fade in turn,
 * with a numbered progress rail along the bottom that doubles as navigation.
 * Visitors who prefer reduced motion get the first poster frame only.
 */
export default function HeroReel({ chapters, labels, duration = 7 }: Props) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [motionOk, setMotionOk] = useState(false);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const ok = !reduce && !saveData;
    // Decided on the client only: the server render shows posters.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMotionOk(ok);
    if (!ok) setPlaying(false);
  }, []);

  // Play the active clip, pause the others; preload the next one.
  useEffect(() => {
    if (!motionOk) return;
    refs.current.forEach((el, i) => {
      if (!el) return;
      const near = i === active || i === (active + 1) % chapters.length;
      if (near && !el.src) el.src = videos[chapters[i].video].src;
      if (i === active && playing) el.play().catch(() => {});
      else el.pause();
    });
  }, [active, playing, motionOk, chapters]);

  // Advance chapters on a timer.
  useEffect(() => {
    if (!playing || !motionOk) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % chapters.length), duration * 1000);
    return () => window.clearTimeout(id);
  }, [active, playing, motionOk, duration, chapters.length]);

  return (
    <>
      <div className="absolute inset-0 -z-20" aria-hidden>
        {chapters.map((c, i) => (
          <video
            key={c.video}
            ref={(el) => {
              refs.current[i] = el;
            }}
            poster={videos[c.video].poster}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>

      <div className="flex items-end gap-4">
        <ol className="grid flex-1 grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-4">
          {chapters.map((c, i) => (
            <li key={c.video}>
              <button type="button" onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined} className="group block w-full text-left">
                <span className="relative block h-0.5 overflow-hidden bg-white/25">
                  <span
                    key={`${active}-${playing}`}
                    className={`absolute inset-y-0 left-0 bg-white ${
                      i < active ? "w-full" : i === active ? (playing && motionOk ? "animate-[reel_linear_forwards] w-0" : "w-full") : "w-0"
                    }`}
                    style={i === active && playing && motionOk ? { animationDuration: `${duration}s` } : undefined}
                  />
                </span>
                <span className="mt-3 flex items-baseline gap-2 text-sm font-medium">
                  <span className="text-white/50">{String(i + 1).padStart(2, "0")}</span>
                  <span className={i === active ? "text-white" : "text-white/70 group-hover:text-white"}>{c.label}</span>
                </span>
                <span className={`mt-1 hidden text-sm leading-snug text-white/70 transition-opacity md:block ${i === active ? "opacity-100" : "opacity-0"}`}>
                  {c.text}
                </span>
              </button>
            </li>
          ))}
        </ol>
        {motionOk && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? labels.pause : labels.play}
            className="press mb-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 hover:border-white"
          >
            {playing ? (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
        )}
      </div>
    </>
  );
}
