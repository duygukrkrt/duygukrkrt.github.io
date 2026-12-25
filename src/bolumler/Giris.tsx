import { yazi } from "../data/metinler";
import { ID } from "../data/projects";
import { kisi } from "../data/site";
import { cevir, type Dil, type Proje } from "../data/types";
import { Dis, DurumEtiketi, birincil, ikincil, kap } from "../ui";

/** Pudra zemin üzerinde iki projenin gerçek ekran görüntüsü. Biri gizlenirse yalnızca diğeri kalır. */
function Vitrin({ one }: { one: Proje[] }) {
  const saklica = one.find(p => p.id === ID.saklica);
  const radar = one.find(p => p.id === ID.engelRadar);
  if (!saklica && !radar) return null;
  // Aynı görseller aşağıda açıklamalarıyla yer aldığı için burada ekran okuyuculara tekrar okunmaz.
  return (
    <div aria-hidden className="relative h-72 overflow-hidden rounded-2xl bg-pudra sm:h-96 lg:h-[27rem]">
      {radar && <img src="/projeler/engelradar-kucuk.webp" alt="" width={700} height={525} className={`absolute top-10 h-auto w-[88%] max-w-none rounded-lg shadow-xl shadow-pembe/15 sm:top-12 ${saklica ? "left-[32%]" : "left-[6%]"}`} />}
      {saklica && <img src="/projeler/saklica-telefon.webp" alt="" width={520} height={1067} className={`absolute top-16 h-auto w-40 rounded-2xl border-4 border-murekkep shadow-2xl shadow-pembe/25 sm:top-20 sm:w-52 ${radar ? "left-[9%]" : "left-1/2 -translate-x-1/2"}`} />}
    </div>
  );
}

export default function Giris({ dil, one, foto }: { dil: Dil; one: Proje[]; foto: boolean }) {
  const y = yazi[dil];
  return (
    <section className={`${kap} py-10 sm:py-14 lg:py-16`}>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          {foto && <img src="/foto.jpg" alt={kisi.ad} width={96} height={96} className="mb-6 size-24 rounded-full object-cover" />}
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl"><span className="block text-xl font-medium tracking-normal text-pembe sm:text-2xl">{y.selam} </span>{kisi.ad}</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed sm:text-xl">{y.kim}</p>
          <p className="mt-3 max-w-lg text-gri">{y.ariyorum}</p>
          <div className="mt-7 flex flex-wrap gap-2 sm:gap-3">
            <a href={`mailto:${kisi.eposta}`} className={birincil}>{y.epostaGonder}</a>
            <Dis dil={dil} href={kisi.linkedin} className={ikincil}>LinkedIn</Dis>
            <Dis dil={dil} href={kisi.github} className={ikincil}>GitHub</Dis>
          </div>
        </div>
        <Vitrin one={one} />
      </div>
      {one.length > 0 && <>
        <h2 className="mt-12 text-base font-semibold tracking-normal text-gri">{y.oneCikan}</h2>
        <ol className="mt-3 grid border-t-2 border-murekkep md:grid-cols-3 md:gap-x-10">
          {one.map(p => (
            <li key={p.id} className="max-md:border-b max-md:border-cizgi">
              <a href={`#proje-${p.id}`} className="group block py-4">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-xl font-bold underline-offset-4 group-hover:text-pembe group-hover:underline">{cevir(p.elle!.baslik, dil)}</span>
                  {p.elle!.durum && <span className="text-sm text-gri"><DurumEtiketi durum={p.elle!.durum} dil={dil} /></span>}
                </span>
                {p.elle!.kisa && <span className="mt-1 block text-gri">{cevir(p.elle!.kisa, dil)}</span>}
              </a>
            </li>
          ))}
        </ol>
      </>}
    </section>
  );
}
