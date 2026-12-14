import { yazi } from "../data/site";
import { yolculuk } from "../data/journey";
import { cevir, type Dil, type M } from "../data/types";
import { Baslik, Belir, kap } from "../components/ui";

export default function Journey({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const c = (m: M) => cevir(m, dil);
  return (
    <section id="journey" className={`${kap} py-16`}>
      <Baslik no="05">{y.yolculuk}</Baslik>
      <ol className="relative mx-auto max-w-3xl">
        <span aria-hidden className="absolute bottom-4 left-4 top-4 border-l-2 border-dashed border-vurgu md:left-1/2" />
        {yolculuk.map((a, i) => (
          <li key={i} className={`relative pb-8 pl-14 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
            <span aria-hidden className={`absolute left-0 top-1 grid h-9 w-9 place-items-center rounded-full bg-koyu text-xs font-semibold text-white ${i % 2 ? "md:-left-[18px]" : "md:left-auto md:-right-[18px]"}`}>{i + 1}</span>
            <Belir>
              <p className="text-xs font-semibold text-gul">{c(a.zaman)}</p>
              <h3 className="font-baslik text-2xl">{c(a.baslik)}</h3>
              <p className="mt-1 text-sm">{c(a.detay)}</p>
            </Belir>
          </li>
        ))}
      </ol>
    </section>
  );
}
