import { kisi, yazi } from "../data/site";
import { buguneKadar, donemler, simdi, sirada } from "../data/journey";
import { cevir, type Dil, type M } from "../data/types";
import { Baslik, kap } from "../components/ui";

export default function About({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const c = (m: M) => cevir(m, dil);
  const baslik = "mb-6 text-2xl font-medium tracking-[-0.03em]";
  return (
    <section id="about" className={`${kap} py-[clamp(3.5rem,7vw,6.5rem)]`}>
      <Baslik>{y.hakkimda}</Baslik>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-16">
        <p className="max-w-[34em] text-[clamp(1.25rem,1.9vw,1.65rem)] leading-snug">{y.bio}</p>
        <div>
          {FOTO_VAR && <img src={kisi.foto} alt={kisi.ad} loading="lazy" className="mb-6 aspect-[4/5] w-full max-w-64 rounded-xl object-cover" />}
          <dl className="grid gap-4">
            {[[y.konum, c(kisi.konum)], [y.diller, y.dilDetay]].map(([k, d]) => <div key={k}><dt className="font-semibold text-buz">{k}</dt><dd className="text-soluk">{d}</dd></div>)}
          </dl>
        </div>
      </div>
      <div className="mt-14 grid gap-10 border-t border-cizgi pt-10 lg:grid-cols-3 lg:gap-12">
        {[{ ad: donemler.simdi, liste: simdi }, { ad: donemler.once, liste: buguneKadar }].map(d => (
          <div key={c(d.ad)}>
            <h3 className={baslik}>{c(d.ad)}</h3>
            <ul className="grid gap-5">{d.liste.map(a => <li key={c(a.baslik)}><h4 className="font-semibold text-buz">{c(a.baslik)}</h4><p className="text-soluk">{c(a.detay)}</p></li>)}</ul>
          </div>
        ))}
        <div><h3 className={baslik}>{c(donemler.sirada)}</h3><p className="text-soluk">{c(sirada)}</p></div>
      </div>
    </section>
  );
}
