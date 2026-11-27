import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import site from '../data/site.json';
import { getPosts, SECTIONS, postUrl } from '../lib/content';

// Newsletter tools (Mailchimp, Brevo, Beehiiv...) can read this feed and email new posts automatically.
export async function GET(context: APIContext) {
  const posts = (await getPosts()).slice(0, 50);
  return rss({
    title: site.site_name,
    description: site.meta_description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.summary,
      link: postUrl(p),
      categories: [SECTIONS[p.data.section].name, ...(p.data.paper ? [p.data.paper] : [])],
    })),
  });
}
