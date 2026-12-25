import { yazi } from "../data/metinler";
import { kisi } from "../data/site";
import { cevir, type Dil } from "../data/types";
import { Baslik, kap } from "../ui";

export default function Hakkimda({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const kunye = [[y.konum, cevir(kisi.konum, dil)], [y.diller, y.dilDetay], [y.ilgi, y.ilgiler]];
  return (
    <section id="hakkimda" className="border-y border-cizgi bg-white py-12 sm:py-16">
      <div className={`${kap} grid gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16`}>
        <div>
          <Baslik>{y.hakkimda}</Baslik>
          <div className="mt-6 max-w-2xl space-y-4 text-lg">{y.bio.map(p => <p key={p}>{p}</p>)}</div>
        </div>
        <dl className="space-y-5 lg:pt-16">
          {kunye.map(([k, v]) => <div key={k}><dt className="font-semibold">{k}</dt><dd className="text-gri">{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
