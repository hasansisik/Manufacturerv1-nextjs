import Image from "next/image";
import { getDictionary } from "@/i18n/server";
import { categoryImage, categoryKeys } from "@/lib/products";
import Section from "@/components/ui/Section";
import Rail from "@/components/ui/Rail";
import LocalLink from "@/components/ui/LocalLink";

/** "Shop by category" rail: 4:5 photo tiles with a white pill anchored bottom-left. */
export default async function CategoryGrid() {
  const t = await getDictionary();

  return (
    <Section>
      <Rail title={t.categories.title} labels={{ previous: t.common.previous, next: t.common.next }}>
        {categoryKeys.map((key) => (
          <li key={key} className="w-[72%] shrink-0 snap-start sm:w-[44%] md:w-[31%] lg:w-[calc((100%-36px)/4)]">
            <LocalLink href={`/products/category/${key}`} className="group relative block aspect-[4/5] overflow-hidden bg-stone">
              <Image src={categoryImage(key)} alt="" fill sizes="(min-width: 1024px) 25vw, 70vw" className="object-cover object-top" />
              <span className="press absolute bottom-6 left-6 inline-flex h-10 items-center rounded-full border border-hairline bg-white px-5 text-base font-medium group-hover:bg-stone">
                {t.categories.items[key].title}
              </span>
            </LocalLink>
          </li>
        ))}
      </Rail>
    </Section>
  );
}
