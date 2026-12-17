import type { ReactNode } from "react";
import Icon from "@/components/ui/Icon";

/** Accordion row: 24px vertical padding, hairline divider, label left, chevron right. Works without JS. */
export default function Disclosure({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-t border-hairline">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-base font-medium [&::-webkit-details-marker]:hidden">
        {title}
        <Icon name="chevron-down" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="pb-6 text-base leading-relaxed">{children}</div>
    </details>
  );
}
