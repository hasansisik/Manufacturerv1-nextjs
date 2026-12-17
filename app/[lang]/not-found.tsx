import { getDictionary } from "@/i18n/server";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";

export default async function NotFound() {
  const t = await getDictionary();

  return (
    <section className="flex min-h-[70svh] items-center bg-white py-20">
      <Container className="text-center">
        <p className="text-base font-medium text-muted">404</p>
        <h1 className="display-campaign mx-auto mt-3 max-w-4xl text-5xl md:text-[64px] lg:text-[96px]">{t.pages.notFound.title}</h1>
        <p className="mx-auto mt-6 max-w-xl text-base text-charcoal">{t.pages.notFound.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button href="/">{t.common.backHome}</Button>
          <Button href="/products" variant="secondary">
            {t.common.viewCatalogue}
          </Button>
        </div>
      </Container>
    </section>
  );
}
