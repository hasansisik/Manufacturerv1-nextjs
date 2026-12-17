"use client";

import { useEffect, useRef } from "react";
import { videos, type VideoKey } from "@/data/media";

type Props = {
  video: VideoKey;
  className?: string;
  /** Start playing only while on screen (default true). */
  lazy?: boolean;
};

/**
 * Muted, looping background clip. Loads only when it scrolls into view and
 * never for visitors who prefer reduced motion or save data — they get the poster.
 */
export default function LoopVideo({ video, className = "", lazy = true }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const { src, poster } = videos[video];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || saveData) return;

    const start = () => {
      if (!el.src) el.src = src;
      el.play().catch(() => {});
    };
    if (!lazy) {
      start();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => (entry.isIntersecting ? start() : el.pause()),
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [src, lazy]);

  return (
    <video
      ref={ref}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
