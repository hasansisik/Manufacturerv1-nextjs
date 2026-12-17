import { contact } from "@/data/site";
import type { VideoKey } from "@/data/media";
import { getDictionary } from "@/i18n/server";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import LoopVideo from "@/components/ui/LoopVideo";

type Props = {
  title?: string;
  text?: string;
  video?: VideoKey;
};

/** Closing call to action: full-width production clip with a centred message and two pills. */
export default async function CtaBanner({ title, text, video = "productionLine" }: Props) {
  const t = await getDictionary();

  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 text-white lg:py-32">
      <div className="absolute inset-0 -z-20">
        <LoopVideo video={video} />
      </div>
      <div className="absolute inset-0 -z-10 bg-black/60" aria-hidden />
      <Container className="text-center">
        <h2 className="display-campaign mx-auto max-w-3xl text-3xl md:text-4xl lg:text-[52px]">{title ?? t.cta.title}</h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">{text ?? t.cta.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <Button href="/contact" variant="on-image">
            {t.common.getQuote}
          </Button>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press inline-flex h-12 items-center justify-center rounded-full border border-white/50 px-8 text-base font-medium text-white hover:border-white"
          >
            {t.common.whatsapp}
          </a>
        </div>
      </Container>
    </section>
  );
}
