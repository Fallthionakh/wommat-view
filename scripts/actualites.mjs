// Collecte les actualités (Google Actualités, édition Sénégal en français) pour chaque sujet de sujets.txt
// et écrit actualites.json, lu par index.html. Lancé toutes les heures par GitHub Actions.
import { readFile, writeFile } from "node:fs/promises";

const MAX_ARTICLES = 600;
const decode = (s) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&apos;/g, "'")
  .replace(/<[^>]+>/g, "").trim();
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`)); return m ? decode(m[1]) : ""; };

const sujets = (await readFile("sujets.txt", "utf8")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#"));
let anciens = [];
try { anciens = JSON.parse(await readFile("actualites.json", "utf8")).articles ?? []; } catch {}

const parCle = new Map();
const cle = (a) => a.titre.toLowerCase().replace(/\W+/g, " ").trim();
for (const a of anciens) parCle.set(cle(a), a);

let erreurs = 0;
for (const sujet of sujets) {
  const url = `https://news.google.com/rss/search?q=${encodeURIComponent(sujet + " when:30d")}&hl=fr&gl=SN&ceid=SN:fr`;
  try {
    const r = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (Wommat View)" } });
    if (!r.ok) throw new Error(String(r.status));
    const xml = await r.text();
    for (const [, it] of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
      const source = tag(it, "source");
      let titre = tag(it, "title");
      if (source && titre.endsWith(" - " + source)) titre = titre.slice(0, -(source.length + 3));
      const d = new Date(tag(it, "pubDate"));
      const a = { titre, lien: tag(it, "link"), date: isNaN(d) ? null : d.toISOString(), source, sujets: [sujet] };
      if (!a.titre || !a.lien) continue;
      const k = cle(a);
      const ex = parCle.get(k);
      if (ex) { if (!ex.sujets?.includes(sujet)) ex.sujets = [...(ex.sujets ?? []), sujet]; }
      else parCle.set(k, a);
    }
  } catch (e) { erreurs++; console.error(`« ${sujet} » : ${e.message}`); }
  await new Promise((ok) => setTimeout(ok, 800)); // politesse envers le serveur
}

const limite = Date.now() - 45 * 864e5; // on garde 45 jours
const articles = [...parCle.values()]
  .filter((a) => !a.date || Date.parse(a.date) >= limite)
  .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
  .slice(0, MAX_ARTICLES);

if (erreurs === sujets.length) { console.error("Aucun sujet n'a pu être lu : fichier inchangé."); process.exit(1); }
await writeFile("actualites.json", JSON.stringify({ maj: new Date().toISOString(), sujets, articles }, null, 1) + "\n");
console.log(`${articles.length} articles, ${sujets.length} sujets, ${erreurs} erreur(s).`);
