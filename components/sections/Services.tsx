import type { VideoKey } from "@/data/media";
import { getDictionary } from "@/i18n/server";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import CapabilityTabs from "@/components/sections/CapabilityTabs";

/** One clip per service, in dictionary order. */
const CLIPS: VideoKey[] = ["productionLine", "cutting", "sewing", "fabric", "embroideryCloseup", "knitting"];

/** What we offer: dark band with interactive capability list and production footage. */
export default async function Services({ title }: { title?: string }) {
  const t = await getDictionary();
  const items = t.services.items.map((s, i) => ({ ...s, video: CLIPS[i % CLIPS.length] }));

  return (
    <section className="bg-ink py-16 text-white lg:py-24">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 lg:mb-14">
          <div className="max-w-2xl">
            <p className="text-base font-medium text-white/60">{t.services.label}</p>
            <h2 className="display-campaign mt-2 text-3xl lg:text-[44px]">{title ?? t.services.title}</h2>
            <p className="mt-4 text-lg text-white/70">{t.services.text}</p>
          </div>
          <Button href="/manufacturing" variant="on-image" size="sm">
            {t.common.ourManufacturing}
          </Button>
        </div>
        <CapabilityTabs items={items} />
      </Container>
    </section>
  );
}
