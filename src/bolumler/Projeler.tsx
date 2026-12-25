import { yazi } from "../data/metinler";
import { cevir, type Dil, type Durum, type Proje, type Repo } from "../data/types";
import { Baslik, Dis, DurumEtiketi, baglanti, birincil, ikincil, kap } from "../ui";

const adi = (p: Proje, dil: Dil) => (p.elle ? cevir(p.elle.baslik, dil) : p.ad);
const durumu = (p: Proje): Durum | undefined => p.elle?.durum ?? (p.canli ? "canli" : undefined);
const tarih = (t: string, dil: Dil) =>
  new Intl.DateTimeFormat(dil === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Istanbul" }).format(new Date(t));

const turkceMi = (s: string) => /[çğıöşüÇĞİÖŞÜ]|\b(ve|ile|bir|proje|projesi|uygulama|notlar|dersi)\b/i.test(s);

/** Elle metni olmayan repolarda GitHub açıklaması kullanılır; İngilizce sayfaya Türkçe metin girmez. */
function GithubAciklamasi({ r, dil }: { r: Repo; dil: Dil }) {
  const y = yazi[dil];
  if (!r.aciklama) return <p>{y.aciklamaYok}</p>;
  if (turkceMi(r.aciklama)) return <p>{dil === "tr" ? r.aciklama : y.aciklamaTurkce}</p>;
  return <p lang="en">{r.aciklama}</p>;
}

/** Başlığın altındaki satır: durum, etiket ve son güncelleme */
function Kunye({ p, dil }: { p: Proje; dil: Dil }) {
  const y = yazi[dil];
  const durum = durumu(p);
  return (
    <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[0.95rem] text-gri">
      {durum && <p><span className="sr-only">{y.durumu}: </span><strong className="font-semibold text-murekkep"><DurumEtiketi durum={durum} dil={dil} /></strong></p>}
      {p.elle?.etiket && <p>{cevir(p.elle.etiket, dil)}</p>}
      <p>{y.guncelleme}: <time dateTime={p.guncelleme}>{tarih(p.guncelleme, dil)}</time></p>
    </div>
  );
}

function Bilgiler({ p, dil, altAlta = false }: { p: Proje; dil: Dil; altAlta?: boolean }) {
  const y = yazi[dil];
  const teknoloji = p.elle ? p.elle.teknolojiler.map(t => cevir(t, dil)).join(", ") : p.dil;
  const satirlar = [
    ...(p.elle ? [[y.sorun, cevir(p.elle.sorun, dil)], [y.pay, cevir(p.elle.pay, dil)]] : []),
    ...(teknoloji ? [[y.teknoloji, teknoloji]] : [])
  ];
  return (
    <dl className="mt-5 space-y-3">
      {satirlar.map(([ad, deger]) => (
        <div key={ad} className={altAlta ? "" : "grid gap-x-5 sm:grid-cols-[7.5rem_1fr]"}><dt className="font-semibold">{ad}</dt><dd className="text-gri">{deger}</dd></div>
      ))}
    </dl>
  );
}

function Gorsel({ p, dil, oncelikli }: { p: Proje; dil: Dil; oncelikli?: boolean }) {
  if (p.elle?.cikti) return (
    <figure>
      <pre className="whitespace-pre-wrap wrap-anywhere rounded-lg bg-koyu p-5 text-[0.8rem] leading-relaxed text-[#f4edf2] sm:p-8 sm:text-[0.95rem]"><code lang="en">{p.elle.cikti}</code></pre>
      <figcaption className="mt-3 text-sm text-gri">{yazi[dil].ciktiNot}</figcaption>
    </figure>
  );
  const g = p.elle?.gorsel;
  if (!g) return null;
  return (
    <figure>
      <img src={`/projeler/${g.ad}-kucuk.webp`} srcSet={`/projeler/${g.ad}-kucuk.webp ${g.en / 2}w, /projeler/${g.ad}.webp ${g.en}w`}
        sizes="(min-width: 1152px) 610px, (min-width: 1024px) 55vw, 92vw" width={g.en} height={g.boy} alt={cevir(g.alt, dil)}
        loading={oncelikli ? undefined : "lazy"} decoding="async" className="h-auto w-full rounded-lg border border-cizgi" />
      <figcaption className="mt-3 text-sm text-gri">{cevir(g.not, dil)}</figcaption>
    </figure>
  );
}

function OneCikan({ p, dil, ilk }: { p: Proje; dil: Dil; ilk: boolean }) {
  const y = yazi[dil];
  const ad = adi(p, dil);
  return (
    <article id={`proje-${p.id}`} className="grid gap-8 border-t-2 border-murekkep pt-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
      <div className="min-w-0 lg:order-2">
        <h3 className="text-3xl font-bold">{ad}</h3>
        <Kunye p={p} dil={dil} />
        <Bilgiler p={p} dil={dil} altAlta />
        <div className="mt-6 flex flex-wrap gap-3">
          {p.canli && <Dis dil={dil} href={p.canli} ad={ad} className={birincil}>{y.canliAc}</Dis>}
          <Dis dil={dil} href={p.link} ad={ad} className={ikincil}>{y.kod}</Dis>
        </div>
      </div>
      <div className="min-w-0 lg:order-1"><Gorsel p={p} dil={dil} oncelikli={ilk} /></div>
    </article>
  );
}

function Diger({ p, dil, kucuk = false }: { p: Proje; dil: Dil; kucuk?: boolean }) {
  const y = yazi[dil];
  const ad = adi(p, dil);
  return (
    <article id={`proje-${p.id}`} className={`min-w-0 border-t border-murekkep/40 pt-5 ${kucuk ? "text-[0.95rem]" : ""}`}>
      <h4 className={`font-bold tracking-tight wrap-anywhere ${kucuk ? "text-lg" : "text-2xl"}`}>{ad}</h4>
      <Kunye p={p} dil={dil} />
      {p.elle?.gorsel && <div className="mt-5"><Gorsel p={p} dil={dil} /></div>}
      {!p.elle && <div className="mt-3"><GithubAciklamasi r={p} dil={dil} /></div>}
      <Bilgiler p={p} dil={dil} />
      <div className="mt-3 flex flex-wrap gap-x-6">
        {p.canli && <Dis dil={dil} href={p.canli} ad={ad} className={baglanti}>{y.canliAc}</Dis>}
        <Dis dil={dil} href={p.link} ad={ad} className={baglanti}>{y.kod}</Dis>
      </div>
    </article>
  );
}

export default function Projeler({ dil, one, diger, ders }: { dil: Dil; one: Proje[]; diger: Proje[]; ders: Proje[] }) {
  const y = yazi[dil];
  return (
    <section id="projeler" className={`${kap} py-12 sm:py-16`}>
      <Baslik>{y.projeler}</Baslik>
      <div className="mt-8 space-y-12 lg:space-y-16">{one.map((p, i) => <OneCikan key={p.id} p={p} dil={dil} ilk={i === 0} />)}</div>
      {diger.length > 0 && <>
        <h3 className="mt-16 text-2xl font-bold">{y.digerProjeler}</h3>
        <div className="mt-6 grid gap-12 lg:grid-cols-2">{diger.map(p => <Diger key={p.id} p={p} dil={dil} />)}</div>
      </>}
      {ders.length > 0 && <>
        <h3 className="mt-16 text-xl font-bold">{y.ders}</h3>
        <div className="mt-5 grid gap-x-12 gap-y-10 lg:grid-cols-2">{ders.map(p => <Diger key={p.id} p={p} dil={dil} kucuk />)}</div>
      </>}
    </section>
  );
}
