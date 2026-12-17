"use client";

import { useState } from "react";
import type { VideoKey } from "@/data/media";
import LoopVideo from "@/components/ui/LoopVideo";

type Item = { title: string; text: string; video: VideoKey };

/**
 * Services as an interactive list: choosing a capability on the left swaps the
 * production clip on the right. On mobile each row opens its own clip inline.
 */
export default function CapabilityTabs({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <ol className="border-t border-white/15 lg:col-span-5">
        {items.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.title} className="border-b border-white/15">
              <button
                type="button"
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                aria-expanded={on}
                className="flex w-full items-baseline gap-5 py-5 text-left"
              >
                <span className="text-sm font-medium text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className={`block text-xl font-medium transition-colors lg:text-2xl ${on ? "text-white" : "text-white/55"}`}>{item.title}</span>
                  <span className={`grid transition-[grid-template-rows] duration-300 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <span className="overflow-hidden">
                      <span className="block pt-2 text-base leading-normal text-white/70">{item.text}</span>
                      {on && (
                        <span className="relative mt-4 block aspect-video overflow-hidden lg:hidden">
                          <LoopVideo video={item.video} className="absolute inset-0" />
                        </span>
                      )}
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="relative hidden overflow-hidden bg-charcoal lg:col-span-7 lg:block">
        {items.map((item, i) => (
          <div key={item.title} className={`absolute inset-0 transition-opacity duration-500 ${i === active ? "opacity-100" : "opacity-0"}`}>
            {i === active && <LoopVideo video={item.video} lazy={false} className="absolute inset-0" />}
          </div>
        ))}
        <div className="aspect-[4/3]" aria-hidden />
      </div>
    </div>
  );
}
