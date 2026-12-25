// Sayfayı iki dilde de oluşturup denetler. Önce "npm run build" çalıştırılmalıdır.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { runnerImport } from "vite";

const kok = p => fileURLToPath(new URL(`../${p}`, import.meta.url));
const repolar = JSON.parse(readFileSync(kok("public/repolar.json"), "utf8"));
const { module: { elle, grupla } } = await runnerImport(kok("src/data/projects.ts"));

test("her repo tam bir kez görünür", () => {
  const { projeler, dersler } = grupla(repolar);
  assert.deepEqual([...projeler, ...dersler].map(p => p.id).sort(), repolar.map(r => r.id).sort());
});

test("yeni repo listeye eklenir, adı değişen repo metnini korur", () => {
  const yeni = { id: 1, ad: "yepyeni", aciklama: "Deneme", dil: "Go", guncelleme: "2026-01-01T00:00:00Z", link: "https://github.com/duygukrkrt/yepyeni", canli: null, konular: [] };
  const adiDegisen = { ...repolar.find(r => elle[r.id]?.one === 1), ad: "baska-ad" };
  const { projeler } = grupla([yeni, adiDegisen]);
  assert.deepEqual(projeler.map(p => p.id), [adiDegisen.id, 1]);
  assert.equal(projeler[0].elle.baslik, "Saklıca");
});

test("görseller ve derlenmiş sayfanın dosyaları yerinde", () => {
  for (const e of Object.values(elle)) if (e.gorsel) assert.ok(existsSync(kok(`dist/projeler/${e.gorsel.ad}.webp`)), e.gorsel.ad);
  const html = readFileSync(kok("dist/index.html"), "utf8");
  for (const ad of ["favicon.svg", "favicon-32.png", "apple-touch-icon.png", "og.png"]) {
    assert.ok(html.includes(ad), ad);
    assert.ok(existsSync(kok(`dist/${ad}`)), ad);
  }
});
