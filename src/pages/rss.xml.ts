import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

export async function GET(context: { site: URL }) {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.updated - +a.data.updated);
  return rss({
    title: `${SITE.name} – Food export guides`,
    description: 'Guides for food exporters: finding importers, outreach, regulations and trade fairs.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.updated, link: `/blog/${p.id}/` })),
  });
}
