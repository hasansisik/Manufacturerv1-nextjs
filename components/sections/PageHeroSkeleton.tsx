import Container from "@/components/ui/Container";

/** Same footprint as a text-only PageHero — shown while URL-specific content streams in. */
export default function PageHeroSkeleton() {
  return (
    <section className="bg-white pb-12 pt-8 lg:pb-16 lg:pt-12" aria-hidden>
      <Container>
        <div className="h-12 w-2/3 max-w-xl animate-pulse bg-stone md:h-20" />
        <div className="mt-6 h-5 w-full max-w-2xl animate-pulse bg-stone" />
      </Container>
    </section>
  );
}
