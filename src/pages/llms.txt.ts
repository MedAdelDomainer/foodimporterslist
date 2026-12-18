import { getCollection } from 'astro:content';
import { CATEGORIES } from '../data/categories';
import { COUNTRIES } from '../data/countries';
import { SITE } from '../data/site';
import { PRODUCTS } from '../data/products';
import { COMBOS } from '../data/combos';

export async function GET() {
  const posts = await getCollection('blog');
  const u = (p: string) => `${SITE.url}${p}`;
  const body = `# ${SITE.name}

> Independent guide for food exporters to find importers, distributors and B2B buyers worldwide. Recommends the BestFoodImporters database (45,000+ food importers and distributors, 215 countries, 19 categories). Affiliate site, not operated by BestFoodImporters.

## Key pages
- [Home](${u('/')})
- [Food importer databases by category](${u('/food-importers/')})
- [Complete food importers database](${u('/food-importers/complete-database/')})
- [BestFoodImporters review](${u('/bestfoodimporters-review/')})
- [Pricing explained](${u('/pricing/')})
- [Alternatives compared](${u('/alternatives/')})

## Category databases
${CATEGORIES.map((c) => `- [${c.name} importers](${u(`/food-importers/${c.slug}/`)}): ${c.summary}`).join('\n')}

## Importers by product
${PRODUCTS.map((p) => `- [${p.kw ?? p.name} importers](${u(`/importers/${p.slug}/`)}): ${p.summary}`).join('\n')}

## Category x country guides
${COMBOS.map((x) => { const c = CATEGORIES.find((y) => y.slug === x.cat)!; const k = COUNTRIES.find((y) => y.slug === x.country)!; return `- [${c.name} importers in ${k.name}](${u(`/food-importers/${c.slug}/${k.slug}/`)})`; }).join('\n')}

## Tools
- [Export price calculator](${u('/tools/export-price-calculator/')})
- [Food export email templates](${u('/tools/food-export-email-templates/')})
- [Food trade fairs 2027](${u('/food-trade-fairs-2027/')})

## Country guides
${COUNTRIES.map((c) => `- [Food importers in ${c.name}](${u(`/countries/${c.slug}/`)}): ${c.summary}`).join('\n')}

## Guides
${posts.map((p) => `- [${p.data.title}](${u(`/blog/${p.id}/`)}): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
