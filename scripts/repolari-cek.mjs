// Herkese açık repoları GitHub'dan çekip public/repolar.json dosyasına yazar.
// GitHub cevap vermezse sırayla yayındaki sitenin listesi ve repodaki kopya kullanılır;
// hiçbir proje silinmez ve derleme durmaz.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

export const KULLANICI = "duygukrkrt";
export const GIZLENEN = ["duygukrkrt.github.io", "duygukrkrt"]; // site ve profil repoları
const YAYINDAKI = `https://${KULLANICI}.github.io/repolar.json`;
const DOSYA = fileURLToPath(new URL("../public/repolar.json", import.meta.url));

/** GitHub kaydını sitenin kullandığı kısa biçime çevirir. */
export function cevir(r) {
  let canli = null;
  if (/^https?:\/\//.test(r.homepage ?? "") && !r.homepage.includes(`//${KULLANICI}.github.io`)) canli = r.homepage;
  else if (r.has_pages) canli = `https://${KULLANICI}.github.io/${r.name}/`; // ad değişince adres de değişir
  return {
    id: r.id, ad: r.name, aciklama: r.description || null, dil: r.language ?? null,
    guncelleme: r.pushed_at, link: r.html_url, canli, konular: r.topics ?? []
  };
}

/** Gizli, çatallanmış (fork) ve sitede görünmeyecek repoları eler. */
export const sec = liste => liste
  .filter(r => !r.private && !r.fork && !GIZLENEN.includes(r.name.toLowerCase()))
  .map(cevir)
  .sort((a, b) => a.id - b.id);

const gecerli = l => Array.isArray(l) && l.length > 0 && l.every(r => r.id && r.ad && r.guncelleme && r.link?.startsWith("https://github.com/"));

async function getir(url, secenek = {}) {
  const cevap = await fetch(url, { ...secenek, signal: AbortSignal.timeout(20_000) });
  if (!cevap.ok) throw new Error(`${url} ${cevap.status} döndürdü`);
  return cevap.json();
}

export async function githubdan() {
  const jeton = process.env.GITHUB_TOKEN; // Actions'ın kendi jetonu, yalnızca istek sınırını artırır
  const headers = { accept: "application/vnd.github+json", ...(jeton && { authorization: `Bearer ${jeton}` }) };
  const hepsi = [];
  for (let sayfa = 1; ; sayfa++) {
    const liste = await getir(`https://api.github.com/users/${KULLANICI}/repos?type=owner&per_page=100&page=${sayfa}`, { headers });
    if (!Array.isArray(liste)) throw new Error("GitHub beklenmeyen bir cevap verdi");
    hepsi.push(...liste);
    if (liste.length < 100) return sec(hepsi);
  }
}

/** Kaynakları sırayla dener, ilk geçerli listeyi döndürür. */
export async function ilkGecerli(kaynaklar) {
  for (const [ad, al] of kaynaklar) {
    try {
      const liste = await al();
      if (gecerli(liste)) return { ad, liste };
      console.log(`::warning::${ad}: liste boş veya hatalı`);
    } catch (hata) {
      console.log(`::warning::${ad}: ${hata.message}`);
    }
  }
  return null;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const sonuc = await ilkGecerli([
    ["GitHub API", githubdan],
    ["Yayındaki site", () => getir(YAYINDAKI)],
    ["Repodaki kopya", async () => JSON.parse(await readFile(DOSYA, "utf8"))]
  ]);
  if (!sonuc) throw new Error("Hiçbir kaynaktan repo listesi alınamadı");
  await writeFile(DOSYA, JSON.stringify(sonuc.liste, null, 2) + "\n");
  console.log(`${sonuc.ad}: ${sonuc.liste.length} repo (${sonuc.liste.map(r => r.ad).join(", ")})`);
}
