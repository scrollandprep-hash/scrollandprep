import { getPosts, SECTIONS, fmtDate, postUrl } from '../lib/content';

export async function GET() {
  const posts = await getPosts();
  const index = posts.map((p) => ({
    t: p.data.title,
    s: p.data.summary ?? '',
    p: p.data.paper ?? '',
    sec: SECTIONS[p.data.section].name,
    d: fmtDate(p.data.date),
    u: postUrl(p),
    b: (p.body ?? '').replace(/[#*_>`\[\]()!-]/g, ' ').replace(/\s+/g, ' ').slice(0, 1500),
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
