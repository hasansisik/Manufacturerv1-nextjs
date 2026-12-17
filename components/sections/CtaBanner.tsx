import { contact } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import { products } from "@/lib/products";
import Button from "@/components/ui/Button";
import CampaignTile from "@/components/sections/CampaignTile";

type Props = {
  title?: string;
  text?: string;
};

/** Closing call to action as a campaign tile: photo + ink panel with display headline and pills. */
export default async function CtaBanner({ title, text }: Props) {
  const t = await getDictionary();
  const photo = products.find((p) => p.code === "3138")?.colours[0]?.images[0] ?? "";

  return (
    <CampaignTile image={photo} title={title ?? t.cta.title} text={text ?? t.cta.text} reverse>
      <Button href="/contact" variant="on-image">
        {t.common.getQuote}
      </Button>
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="press inline-flex h-12 items-center justify-center rounded-full border border-ash px-8 text-base font-medium text-white hover:border-white"
      >
        {t.common.whatsapp}
      </a>
    </CampaignTile>
  );
}
