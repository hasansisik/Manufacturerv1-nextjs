import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureList from "@/components/ui/FeatureList";
import Button from "@/components/ui/Button";

type Props = {
  title?: string;
  /** Show only the first N services (home page) with a link to the manufacturing page. */
  limit?: number;
};

export default async function Services({ title, limit }: Props) {
  const t = await getDictionary();
  const items = limit ? t.services.items.slice(0, limit) : t.services.items;

  return (
    <Section>
      <SectionHeading
        title={title ?? t.services.title}
        text={t.services.text}
        action={
          limit ? (
            <Button href="/manufacturing" variant="outline" size="sm" className="hidden sm:inline-flex">
              {t.common.ourManufacturing}
            </Button>
          ) : undefined
        }
      />
      <FeatureList items={items} columns={limit === 4 ? 4 : 3} />
    </Section>
  );
}
