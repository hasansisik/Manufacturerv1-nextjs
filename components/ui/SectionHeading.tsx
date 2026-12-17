import type { ReactNode } from "react";

type Props = {
  title: string;
  /** Short line under the title, in muted text. */
  text?: string;
  /** Right-aligned controls: a pill link or rail paddles. */
  action?: ReactNode;
};

/** Section header: 24–32px medium title, sits directly above its content. */
export default function SectionHeading({ title, text, action }: Props) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6 lg:mb-8">
      <div className="max-w-3xl">
        <h2 className="text-2xl font-medium leading-tight lg:text-[2rem]">{title}</h2>
        {text && <p className="mt-2 text-base leading-normal text-muted">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
