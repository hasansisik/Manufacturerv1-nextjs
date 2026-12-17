import { getDictionary } from "@/i18n/server";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FeatureList from "@/components/ui/FeatureList";
import Button from "@/components/ui/Button";

export default async function ProcessSteps({ tone = "white" }: { tone?: "white" | "stone" }) {
  const t = await getDictionary();

  return (
    <Section tone={tone} id="process">
      <SectionHeading
        title={t.process.title}
        text={t.process.text}
        action={
          <Button href="/contact" variant="outline" size="sm" className="hidden sm:inline-flex">
            {t.common.sendRequest}
          </Button>
        }
      />
      <FeatureList items={t.process.items} columns={3} numbered tone={tone} />
    </Section>
  );
}
