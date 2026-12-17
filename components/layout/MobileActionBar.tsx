import { contact } from "@/data/site";
import { getDictionary } from "@/i18n/server";
import LocalLink from "@/components/ui/LocalLink";
import Icon from "@/components/ui/Icon";

/** Sticky bottom bar on mobile: WhatsApp · Quote (primary pill) · Call. */
export default async function MobileActionBar() {
  const t = await getDictionary();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-line bg-white px-4 py-3 lg:hidden">
      <a
        href={contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.common.whatsapp}
        className="press flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-stone"
      >
        <Icon name="whatsapp" className="h-5 w-5" />
      </a>
      <LocalLink href="/contact" className="press flex h-12 flex-1 items-center justify-center rounded-full bg-ink text-base font-medium text-white">
        {t.common.getQuote}
      </LocalLink>
      <a href={contact.phoneHref} className="press flex h-12 shrink-0 items-center justify-center rounded-full bg-stone px-5 text-base font-medium">
        {t.common.call}
      </a>
    </div>
  );
}
