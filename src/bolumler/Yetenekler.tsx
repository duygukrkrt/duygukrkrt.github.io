import { ayrica, kanitli, yazi } from "../data/metinler";
import { cevir, type Dil, type Proje } from "../data/types";
import { Baslik, kap } from "../ui";

export default function Yetenekler({ dil, projeler }: { dil: Dil; projeler: Proje[] }) {
  const y = yazi[dil];
  const satirlar = kanitli
    .map(k => ({ ad: cevir(k.ad, dil), nerede: k.nerede.flatMap(n => {
      if (n === "site") return [{ href: "https://github.com/duygukrkrt/duygukrkrt.github.io", ad: y.buSite }];
      const p = projeler.find(x => x.id === n);
      return p ? [{ href: `#proje-${p.id}`, ad: p.elle ? cevir(p.elle.baslik, dil) : p.ad }] : [];
    }) }))
    .filter(s => s.nerede.length > 0); // kullanıldığı repo gizlenirse satır da kalkar
  return (
    <section id="yetenekler" className="border-y border-cizgi bg-white py-12 sm:py-16">
      <div className={kap}>
        <Baslik>{y.yetenekler}</Baslik>
        <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div>
            <h3 className="text-xl font-bold">{y.kanit}</h3>
            <ul className="mt-4 border-t border-murekkep/40">
              {satirlar.map(s => (
                <li key={s.ad} className="grid gap-x-6 border-b border-cizgi py-3 sm:grid-cols-2">
                  <span className="font-semibold">{s.ad}</span>
                  <span className="text-gri">{s.nerede.map((n, i) => (
                    <span key={n.href}>{i > 0 && ", "}<a href={n.href} className="underline decoration-cizgi decoration-2 underline-offset-4 hover:text-pembe hover:decoration-pembe">{n.ad}</a></span>
                  ))}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold">{y.ayrica}</h3>
            <dl className="mt-4 space-y-5 border-t border-murekkep/40 pt-3">
              {ayrica.map(a => <div key={cevir(a.baslik, dil)}><dt className="font-semibold">{cevir(a.baslik, dil)}</dt><dd className="text-gri">{cevir(a.liste, dil)}</dd></div>)}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
