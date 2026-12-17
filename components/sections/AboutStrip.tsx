import { company, media } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import Button from "@/components/ui/Button";
import CampaignTile from "@/components/sections/CampaignTile";

/** Company introduction as an editorial split tile (home page). */
export default async function AboutStrip() {
  const t = await getDictionary();
  const p = t.pages.about;

  return (
    <CampaignTile image={media.factory} imageAlt={p.photoAlts[0]} kicker={`${t.stats.founded} ${company.founded}`} title={p.title} text={p.paragraphs[0]}>
      <Button href="/about" variant="on-image">
        {t.common.moreAboutUs}
      </Button>
    </CampaignTile>
  );
}
