import { yazi } from "../data/site";
import { buguneKadar, donemler, simdi, sirada } from "../data/journey";
import { cevir, type Dil } from "../data/types";
import { Baslik, Belir, kap } from "../components/ui";

export default function Journey({ dil }: { dil: Dil }) {
  const kart = "rounded-3xl p-7 sm:p-9";
  const kutular = [
    { ad: donemler.simdi, liste: simdi, renk: "bg-soft" },
    { ad: donemler.once, liste: buguneKadar, renk: "border border-soft bg-white/70" }
  ];
  return (
    <section id="journey" className={`${kap} py-16`}>
      <Baslik no="05">{yazi[dil].yolculuk}</Baslik>
      <div className="grid gap-5 md:grid-cols-2">
        {kutular.map(k => (
          <Belir key={cevir(k.ad, dil)} className={`${kart} ${k.renk}`}>
            <h3 className="font-baslik text-3xl text-gul">{cevir(k.ad, dil)}</h3>
            <ul className="mt-6 space-y-5">
              {k.liste.map(a => (
                <li key={cevir(a.baslik, dil)}>
                  <h4 className="font-semibold">{cevir(a.baslik, dil)}</h4>
                  <p className="mt-1 text-sm">{cevir(a.detay, dil)}</p>
                </li>
              ))}
            </ul>
          </Belir>
        ))}
        <Belir className={`${kart} bg-koyu text-bej md:col-span-2 md:grid md:grid-cols-[1fr_3fr] md:items-baseline`}>
          <h3 className="font-baslik text-3xl text-vurgu">{cevir(donemler.sirada, dil)}</h3>
          <p className="mt-3 font-baslik text-xl leading-snug sm:text-2xl md:mt-0">{cevir(sirada, dil)}</p>
        </Belir>
      </div>
    </section>
  );
}
