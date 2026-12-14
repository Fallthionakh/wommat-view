// Relais d'actualités pour Wommat View (Cloudflare Worker, offre gratuite).
// Le navigateur ne peut pas lire Google Actualités directement (CORS) : ce Worker lit le flux RSS
// de Google Actualités côté serveur et renvoie les articles en JSON à la page Wommat View.
// Appel : https://<votre-worker>.workers.dev/?q=paludisme%20Thi%C3%A8s

const ORIGINES = [
  "https://fallthionakh.github.io",
  "http://localhost",
  "null", // fichier index.html ouvert directement sur l'ordinateur
];

function cors(origin) {
  const ok = ORIGINES.some((o) => origin === o || origin?.startsWith(o + ":"));
  return {
    "Access-Control-Allow-Origin": ok ? origin : ORIGINES[0],
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Vary": "Origin",
  };
}

const decode = (s) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
  .replace(/<[^>]+>/g, "").trim();
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)); return m ? decode(m[1]) : ""; };

export default {
  async fetch(request) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") return new Response(null, { headers: cors(origin) });

    const url = new URL(request.url);
    const q = (url.searchParams.get("q") || "").trim().slice(0, 200);
    if (!q) return Response.json({ error: "Paramètre q manquant" }, { status: 400, headers: cors(origin) });

    const rss = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=fr&gl=SN&ceid=SN:fr`;
    const r = await fetch(rss, { cf: { cacheTtl: 600, cacheEverything: true } });
    if (!r.ok) return Response.json({ error: `Google Actualités : ${r.status}` }, { status: 502, headers: cors(origin) });

    const xml = await r.text();
    const articles = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 30).map(([, it]) => {
      const source = tag(it, "source");
      let titre = tag(it, "title");
      if (source && titre.endsWith(" - " + source)) titre = titre.slice(0, -(source.length + 3));
      return { titre, lien: tag(it, "link"), date: tag(it, "pubDate"), source };
    });

    return Response.json({ q, articles }, {
      headers: { ...cors(origin), "Cache-Control": "public, max-age=600" },
    });
  },
};
