// Cloudflare Worker (gratis): proxy Yahoo Finance dengan CORS, tanpa cache.
// Deploy -> salin URL -> buka situs dengan ?worker=https://nama.workers.dev (tersimpan otomatis).
export default {
  async fetch(req) {
    const u = new URL(req.url).searchParams.get('url') || '';
    const h = { 'Access-Control-Allow-Origin': '*' };
    if (!/^https:\/\/query[12]\.finance\.yahoo\.com\//.test(u)) return new Response('forbidden', { status: 403, headers: h });
    const r = await fetch(u, { headers: { 'User-Agent': 'Mozilla/5.0' }, cf: { cacheTtl: 0 } });
    return new Response(r.body, { status: r.status, headers: { ...h, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
  }
};
