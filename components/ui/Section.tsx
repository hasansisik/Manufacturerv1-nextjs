import type { ReactNode } from "react";
import Container from "@/components/ui/Container";

type Tone = "white" | "stone";

type Props = {
  children: ReactNode;
  tone?: Tone;
  id?: string;
  className?: string;
};

const tones: Record<Tone, string> = {
  white: "bg-white text-ink",
  stone: "bg-stone text-ink",
};

/** Single source of vertical rhythm: 48px sections (64px on large screens). */
export default function Section({ children, tone = "white", id, className = "" }: Props) {
  return (
    <section id={id} className={`scroll-mt-20 py-12 lg:py-16 ${tones[tone]} ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
