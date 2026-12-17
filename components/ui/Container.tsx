import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Single source of horizontal page padding; content holds at ~1440px, gutters grow on wide screens. */
export default function Container({ children, className = "" }: Props) {
  return <div className={`mx-auto w-full max-w-[1440px] px-5 md:px-12 ${className}`}>{children}</div>;
}
