import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

import { siteConfig } from "../../config.ts";

export async function GET(context: APIContext) {
  const posts = await getCollection('blog');

  const items = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    link: `/blog/articles/${post.id}/`,
    pubDate: post.data.date,
  })).sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: siteConfig.rss.title,
    description: siteConfig.rss.description,
    site: context.site ?? (siteConfig.site.site + siteConfig.site.base),
    items: items,
  });
}
