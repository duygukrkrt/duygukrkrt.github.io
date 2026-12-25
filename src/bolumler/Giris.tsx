import { yazi } from "../data/metinler";
import { kisi } from "../data/site";
import { cevir, type Dil, type Proje } from "../data/types";
import { Dis, DurumEtiketi, birincil, ikincil, kap } from "../ui";

export default function Giris({ dil, one, foto }: { dil: Dil; one: Proje[]; foto: boolean }) {
  const y = yazi[dil];
  return (
    <section className={`${kap} grid gap-12 py-12 sm:py-16 lg:grid-cols-[7fr_5fr] lg:items-end lg:gap-16 lg:py-24`}>
      <div>
        {foto && <img src="/foto.jpg" alt={kisi.ad} width={112} height={112} className="mb-6 size-28 rounded-lg object-cover" />}
        <h1 className="text-5xl font-extrabold leading-none sm:text-7xl">Duygu<br />Karakurt</h1>
        <p className="mt-7 max-w-xl text-xl leading-snug sm:text-2xl">
          {y.kim} <strong className="font-semibold text-pembe">{y.ariyorum}</strong>
        </p>
        <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          <a href={`mailto:${kisi.eposta}`} className={birincil}>{y.epostaGonder}</a>
          <Dis dil={dil} href={kisi.linkedin} className={ikincil}>LinkedIn</Dis>
          <Dis dil={dil} href={kisi.github} className={ikincil}>GitHub</Dis>
        </div>
      </div>
      {one.length > 0 && (
        <div>
          <h2 className="text-base font-semibold tracking-normal text-gri">{y.oneCikan}</h2>
          <ol className="mt-3 border-t-2 border-murekkep">
            {one.map(p => (
              <li key={p.id} className="border-b border-cizgi">
                <a href={`#proje-${p.id}`} className="group block py-4">
                  <span className="flex items-baseline justify-between gap-4">
                    <span className="text-xl font-bold underline-offset-4 group-hover:text-pembe group-hover:underline sm:text-2xl">{cevir(p.elle!.baslik, dil)}</span>
                    {p.elle!.durum && <span className="text-sm text-gri"><DurumEtiketi durum={p.elle!.durum} dil={dil} /></span>}
                  </span>
                  {p.elle!.kisa && <span className="mt-1 block text-gri">{cevir(p.elle!.kisa, dil)}</span>}
                </a>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
}
