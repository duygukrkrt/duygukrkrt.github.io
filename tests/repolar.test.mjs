import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { cevir, githubdan, ilkGecerli, sec } from "../scripts/repolari-cek.mjs";

const repo = (id, name, ek = {}) => ({
  id, name, description: null, language: "Python", pushed_at: "2026-01-01T00:00:00Z", private: false, fork: false,
  html_url: `https://github.com/duygukrkrt/${name}`, homepage: null, has_pages: false, topics: [], ...ek
});
const gercekFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = gercekFetch; });

test("site, profil, gizli ve fork repolar listeye girmez", () => {
  const l = sec([repo(1, "duygukrkrt"), repo(2, "duygukrkrt.github.io"), repo(3, "gizli", { private: true }), repo(4, "fork", { fork: true }), repo(5, "yeni-proje")]);
  assert.deepEqual(l.map(r => r.ad), ["yeni-proje"]);
});

test("canlı link reponun güncel adından üretilir", () => {
  const r = cevir(repo(1, "yeni-ad", { has_pages: true, homepage: "https://duygukrkrt.github.io/eski-ad/" }));
  assert.equal(r.canli, "https://duygukrkrt.github.io/yeni-ad/");
  assert.equal(cevir(repo(1, "a", { homepage: "https://ornek.dev" })).canli, "https://ornek.dev");
  assert.equal(cevir(repo(1, "a", { homepage: "javascript:alert(1)" })).canli, null);
});

test("100'den fazla repo sayfa sayfa çekilir", async () => {
  globalThis.fetch = async url => {
    const sayfa = Number(new URL(url).searchParams.get("page"));
    return Response.json(Array.from({ length: sayfa === 1 ? 100 : 3 }, (_, i) => repo(sayfa * 1000 + i, `r${sayfa}-${i}`)));
  };
  assert.equal((await githubdan()).length, 103);
});

test("API hata verirse veya boş dönerse son bilinen liste kullanılır", async () => {
  const eski = sec([repo(1, "eski-proje")]);
  for (const cevap of [new Response("", { status: 503 }), Response.json([]), Response.json({ message: "limit" })]) {
    globalThis.fetch = async () => cevap;
    const sonuc = await ilkGecerli([["GitHub API", githubdan], ["Yedek", async () => eski]]);
    assert.deepEqual(sonuc, { ad: "Yedek", liste: eski });
  }
});
