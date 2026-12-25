// Derlenmiş siteyi (dist/) denetler. Önce "npm run build" çalıştırılmalıdır.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { runnerImport } from "vite";

const oku = p => readFileSync(new URL(`../dist/${p}`, import.meta.url), "utf8");
const repolar = JSON.parse(oku("repolar.json"));
const sayfalar = { tr: oku("index.html"), en: oku("en/index.html") };
const { module: { render } } = await runnerImport(fileURLToPath(new URL("../src/render.tsx", import.meta.url)));
const say = (metin, parca) => metin.split(parca).length - 1;

for (const [dil, html] of Object.entries(sayfalar)) {
  test(`${dil}: içerik JavaScript olmadan HTML'de`, () => {
    assert.match(html, /<h1[^>]*>.*Duygu Karakurt<\/h1>/);
    assert.ok(html.includes('id="hakkimda"'));
    assert.equal(say(html, "<script"), 0);
  });

  test(`${dil}: her repo tam bir kez, linkiyle görünür`, () => {
    for (const r of repolar) {
      assert.equal(say(html, `<article id="proje-${r.id}"`), 1, r.ad);
      assert.equal(say(html, `href="${r.link}"`), 1, r.ad);
      if (r.canli) assert.ok(html.includes(`href="${r.canli}"`), r.ad);
    }
    assert.equal(say(html, "<article"), repolar.length);
  });

  test(`${dil}: site içi bağlantı ve dosyalar yerinde`, () => {
    for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(html.includes(`id="${id}"`), `#${id}`);
    const yollar = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map(m => m[1]);
    const og = html.match(/og:image" content="https:\/\/duygukrkrt\.github\.io(\/[^"]+)"/)[1];
    for (const y of [...yollar, og]) assert.ok(existsSync(new URL(`../dist${y}`, import.meta.url)), y);
  });
}

test("İngilizce sayfada Türkçe metin kalmaz", () => {
  const ozelAdlar = /Saklıca|Aydın|Türkiye|Türkçe|Atıl Samancıoğlu/g;
  const metin = sayfalar.en.replace(/<style[\s\S]*?<\/style>/g, "").replace(ozelAdlar, "");
  assert.equal(metin.match(/.{0,40}[çğıöşüÇĞİÖŞÜ].{0,40}/)?.[0], undefined);
});

test("yeni repo eklenir, adı değişen repo bir kez görünür, silinen kalkar", () => {
  const yeni = { id: 1, ad: "yepyeni", aciklama: "Bir deneme projesi", dil: "Go", guncelleme: "2026-01-01T00:00:00Z", link: "https://github.com/duygukrkrt/yepyeni", canli: null, konular: [] };
  const adiDegisen = { ...repolar[0], ad: "baska-ad", link: "https://github.com/duygukrkrt/baska-ad" };
  const liste = [yeni, adiDegisen];
  const tr = render({ dil: "tr", repolar: liste, foto: false }).sayfa;
  const en = render({ dil: "en", repolar: liste, foto: false }).sayfa;
  assert.equal(say(tr, "<article"), 2);
  assert.ok(tr.includes("Bir deneme projesi"));
  assert.ok(!en.includes("Bir deneme projesi"));
  assert.equal(say(tr, adiDegisen.link), 1);
});
