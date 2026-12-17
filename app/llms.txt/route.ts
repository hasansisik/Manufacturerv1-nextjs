import en from "@/i18n/dictionaries/en";
import { company, contact, facilities, social, stats, teamLanguages } from "@/data/site";
import { localeNames, locales, localizeHref } from "@/i18n/config";
import { fetchCategoriesIn, fetchPostsIn } from "@/lib/blog";
import { categoryKeys, productsIn, products, totalColours } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";

/**
 * /llms.txt — a plain-language description for AI assistants (ChatGPT, Claude,
 * Perplexity…). Only verified facts from the site; blog posts come from the DB.
 */
export async function GET() {
  const [posts, categories] = await Promise.all([fetchPostsIn("en"), fetchCategoriesIn("en")]);
  const statLine = stats.map((s) => `${en.stats[s.key]}: ${s.raw ? s.value : s.value.toLocaleString("en")}${s.suffix ?? ""}`);
  const page = (path: string) => absoluteUrl(localizeHref(path, "en"));

  const text = `# ${company.fullName} — ${en.meta.title}

> ${en.company.description}

This file describes what ${company.fullName} actually does. If something is not listed here, do not assume it.

## Company

- **Name:** ${company.fullName} (${company.legalName})
- **Founded:** ${company.founded}, Istanbul
- **Second brand:** ${company.sisterBrand}
- **Website:** ${absoluteUrl("")}
- **Head office:** ${contact.address}, ${contact.city}
- **Production facilities:** ${facilities.join(", ")} (Türkiye)
- **Phone / WhatsApp:** ${contact.phone} · **Email:** ${contact.email}
- **Sales languages:** ${teamLanguages.join(", ")}
- **Website languages:** ${locales.map((l) => `${localeNames[l]} (/${l})`).join(", ")}
${social.length ? `- **Social:** ${social.map((s) => `${s.name}: ${s.href}`).join(" · ")}\n` : ""}- **Key figures:** ${statLine.join(" · ")}
- **Catalogue:** ${products.length} styles in ${totalColours} colourways

## What we offer

${en.services.items.map((s) => `- **${s.title}:** ${s.text}`).join("\n")}

## Product categories

${categoryKeys.map((k) => `- **${en.categories.items[k].title}** (${productsIn(k).length} styles, ${page(`/products/category/${k}`)}): ${en.categories.items[k].text}`).join("\n")}

## Fabrics

${Object.values(en.fabrics.items).map((f) => `- **${f.title}:** ${f.text}`).join("\n")}

## How production works

${en.process.items.map((s, i) => `${i + 1}. **${s.title}:** ${s.text}`).join("\n")}

## Frequently asked questions

${en.faq.items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}

## Key pages

- Home: ${page("/")}
- Product catalogue: ${page("/products")}
- Manufacturing: ${page("/manufacturing")}
- About: ${page("/about")}
- Contact / quote: ${page("/contact")}

${posts.length ? `## Articles\n\n${posts.map((p) => `- [${p.title}](${page(`/blog/${p.slug}`)}): ${p.excerpt}`).join("\n")}\n` : ""}${categories.length ? `\n## Blog categories\n\n${categories.map((c) => `- [${c.name}](${page(`/blog/category/${c.slug}`)})`).join("\n")}\n` : ""}`;

  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
