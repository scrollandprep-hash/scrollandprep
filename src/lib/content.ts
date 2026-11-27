import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export const SECTIONS = {
  daily:   { name: 'Daily Scroll',     blurb: "Today's exam-relevant news, explained in three minutes." },
  prelims: { name: 'Prelims Pointers', blurb: "Facts you'll be asked to tick, packed for one swipe." },
  mains:   { name: 'Mains Angle',      blurb: 'The same news, turned into an answer you can write in 7 minutes.' },
  visuals: { name: 'Visual Notes',     blurb: 'Maps, timelines and one-page charts worth saving.' },
} as const;

export type SectionKey = keyof typeof SECTIONS;
export const SECTION_KEYS = Object.keys(SECTIONS) as SectionKey[];

/** Published posts, newest first. Drafts and future-dated posts are hidden. */
export async function getPosts(section?: SectionKey): Promise<Post[]> {
  const now = Date.now();
  const all = await getCollection('posts', ({ data }) =>
    !data.draft && data.date.getTime() <= now && (!section || data.section === section));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

export const postUrl = (p: Post) => `/posts/${p.id}/`;

const COLORS = ['#1f4bff', '#e8364f', '#13a26b', '#ff8a00', '#141414', '#7a3cff'];
export function colorFor(key: string) {
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { color: COLORS[h % COLORS.length], motif: h % 4 };
}
