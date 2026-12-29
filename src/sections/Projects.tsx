import { yazi } from "../data/site";
import { grupla } from "../data/projects";
import repolar from "../../public/repolar.json";
import { cevir, type Dil, type Elle, type M, type Proje } from "../data/types";
import { Baslik, Dis, baglanti, kap } from "../components/ui";

const { projeler, dersler } = grupla(repolar);

function Gorsel({ e, dil }: { e: Elle; dil: Dil }) {
  const y = yazi[dil];
  if (e.gorsel) return (
    <figure>
      <img src={`./projeler/${e.gorsel.ad}.webp`} alt={cevir(e.gorsel.alt, dil)} width={e.gorsel.en} height={e.gorsel.boy} loading="lazy" className="max-h-[560px] w-full rounded-xl object-cover object-top" />
      <figcaption className="mt-2.5 text-sm text-soluk">{cevir(e.gorsel.not, dil)}</figcaption>
    </figure>
  );
  if (e.aramalar) return (
    <ul className="grid gap-5 rounded-xl bg-yuzey p-[clamp(1.4rem,4vw,3.5rem)]">
      {e.aramalar.map((a, i) => (
        <li key={i} className={`flex items-baseline justify-between gap-4 ${a.duzeldi ? "text-buz" : ""}`}>
          <b lang="en" className="text-[clamp(1.75rem,4.4vw,4rem)] leading-[1.05] font-medium tracking-[-0.04em]">{a.kelime}</b>
          <span className="text-right">{a.sonuc} {y.sonuc}{a.duzeldi && `, ${y.duzeldi}`}</span>
        </li>
      ))}
    </ul>
  );
  return null;
}

function Satir({ p, acik, dil }: { p: Proje; acik: boolean; dil: Dil }) {
  const y = yazi[dil];
  const c = (m: M) => cevir(m, dil);
  const e = p.elle;
  // İngilizce sayfada GitHub'daki Türkçe açıklama gösterilmez.
  const aciklama = p.aciklama && (dil === "tr" || !/[çğıöşüÇĞİÖŞÜ]/.test(p.aciklama)) ? p.aciklama : y.aciklamaYok;
  const durum = e?.durum ?? (p.canli ? "canli" : undefined);
  const gorselVar = e?.gorsel || e?.aramalar;
  const alan = e ? e.teknolojiler.map(c).join(", ") : p.dil;
  return (
    <details open={acik} className="group border-t border-cizgi last:border-b">
      <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-x-7 gap-y-2 py-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_7.5em_auto] [&::-webkit-details-marker]:hidden">
        <h3 className="text-[clamp(1.7rem,3.1vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.045em] wrap-anywhere group-hover:text-buz">{e ? c(e.baslik) : p.ad}</h3>
        <p className="text-soluk max-lg:col-span-2 max-lg:row-start-2">{e?.kisa ? c(e.kisa) : aciklama}</p>
        <span className="text-buz max-lg:row-start-3">{durum && y.durum[durum]}</span>
        <i aria-hidden className="relative size-[18px] before:absolute before:inset-x-0 before:top-2 before:h-0.5 before:bg-buz after:absolute after:inset-y-0 after:left-2 after:w-0.5 after:bg-buz group-open:after:hidden max-lg:col-start-2 max-lg:row-start-1" />
      </summary>
      <div className={`grid items-center gap-8 pt-2 pb-12 lg:gap-16 ${gorselVar ? "lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]" : ""}`}>
        {e && gorselVar && <Gorsel e={e} dil={dil} />}
        <div>
          {e?.etiket && <p className="mb-4 text-soluk">{c(e.etiket)}</p>}
          <div className={`grid gap-5 ${gorselVar ? "" : "md:grid-cols-2 md:gap-12"}`}>
            {e?.adimlar?.map(a => <div key={c(a.baslik)}><h4 className="font-semibold text-buz">{c(a.baslik)}</h4><p className="text-soluk">{c(a.metin)}</p></div>)}
          </div>
          {alan && <p className="mt-5">{alan}</p>}
          <p className="mt-2 flex flex-wrap gap-x-7">
            {p.canli && <Dis href={p.canli}>{y.canliAc}</Dis>}
            {e?.dene && <a href="#home" className={`${baglanti} text-buz`}>{y.dene}</a>}
            <Dis href={p.link}>{y.incele}</Dis>
          </p>
        </div>
      </div>
    </details>
  );
}

export default function Projects({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  return (
    <section id="projects" className={`${kap} py-[clamp(3.5rem,7vw,6.5rem)]`}>
      <Baslik>{y.projeler}</Baslik>
      <div>{projeler.map((p, i) => <Satir key={p.id} p={p} acik={i === 0} dil={dil} />)}</div>
      {dersler.length > 0 && (
        <div className="mt-14 grid gap-6 lg:grid-cols-3 lg:gap-12">
          <h3 className="text-2xl font-medium tracking-[-0.03em]">{y.dersler}</h3>
          {dersler.map(p => (
            <div key={p.id}><Dis href={p.link}>{p.elle ? cevir(p.elle.baslik, dil) : p.ad}</Dis>{p.elle?.pay && <p className="text-soluk">{cevir(p.elle.pay, dil)}</p>}</div>
          ))}
        </div>
      )}
    </section>
  );
}
