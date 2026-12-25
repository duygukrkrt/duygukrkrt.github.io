import { yazi, yolculuk } from "../data/metinler";
import { cevir, type Dil } from "../data/types";
import { Baslik, kap } from "../ui";

export default function Yolculuk({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  return (
    <section id="yolculuk" className={`${kap} py-12 sm:py-16`}>
      <Baslik>{y.yolculuk}</Baslik>
      <ul className="mt-8 grid border-t border-murekkep/40 lg:grid-cols-2 lg:gap-x-16">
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
    </section>
  );
}
