import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  return rss({
    title: SITE.name,
    description: SITE.description,
    site: context.site!,
    customData: '<language>vi</language>',
    items: (await getPosts()).map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.date, link: `/bai-viet/${p.id}/` })),
  });
}
