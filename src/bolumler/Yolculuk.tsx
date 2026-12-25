import { yazi, yolculuk } from "../data/metinler";
import { kisi } from "../data/site";
import { cevir, type Dil } from "../data/types";
import { Baslik, kap } from "../ui";

export default function Yolculuk({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const kunye = [[y.konum, cevir(kisi.konum, dil)], [y.diller, y.dilDetay], [y.ilgi, y.ilgiler]];
  return (
    <section id="yolculuk" className={`${kap} py-12 sm:py-16`}>
      <Baslik>{y.yolculuk}</Baslik>
      <div className="mt-8 grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <ul className="border-t border-murekkep/40">
          {yolculuk.map(a => (
            <li key={cevir(a.baslik, dil)} className="border-b border-cizgi py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                <h3 className="text-lg font-bold">{cevir(a.baslik, dil)}</h3>
                {a.zaman && <p className="text-sm text-gri">{cevir(a.zaman, dil)}</p>}
              </div>
              <p className="mt-1 text-gri">{cevir(a.detay, dil)}</p>
            </li>
          ))}
        </ul>
        <dl className="space-y-5 border-t border-murekkep/40 pt-5">
          {kunye.map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd className="text-gri">{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
