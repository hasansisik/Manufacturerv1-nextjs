"use client";

import { useRef, type ReactNode } from "react";
import Icon from "@/components/ui/Icon";

type Props = {
  title: string;
  /** Pill link shown next to the paddles. */
  action?: ReactNode;
  labels: { previous: string; next: string };
  children: ReactNode;
};

/** Horizontal scroll rail with circular paddles (desktop) and a peek of the next card (mobile). */
export default function Rail({ title, action, labels, children }: Props) {
  const ref = useRef<HTMLUListElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between gap-6 lg:mb-8">
        <h2 className="text-2xl font-medium leading-tight lg:text-[2rem]">{title}</h2>
        <div className="flex items-center gap-3">
          {action}
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={labels.previous}
            className="press hidden h-12 w-12 items-center justify-center rounded-full bg-stone hover:bg-line md:flex"
          >
            <Icon name="arrow-left" className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={labels.next}
            className="press hidden h-12 w-12 items-center justify-center rounded-full bg-stone hover:bg-line md:flex"
          >
            <Icon name="arrow-right" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <ul ref={ref} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 md:mx-0 md:scroll-px-0 md:px-0">
        {children}
      </ul>
    </div>
  );
}
