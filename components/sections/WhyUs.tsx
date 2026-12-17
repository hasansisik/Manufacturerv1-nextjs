import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureList from "@/components/ui/FeatureList";

export default async function WhyUs() {
  const t = await getDictionary();

  return (
    <Section>
      <SectionHeading title={t.whyUs.title} />
      <FeatureList items={t.whyUs.items} columns={4} />
    </Section>
  );
}
