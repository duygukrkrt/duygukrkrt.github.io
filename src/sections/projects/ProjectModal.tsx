import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { yazi } from "../../data/site";
import { cevir, type Dil, type M, type Proje } from "../../data/types";
import { buton } from "../../components/ui";

export default function ProjectModal({ p, kapat, dil }: { p: Proje | null; kapat: () => void; dil: Dil }) {
  const c = (m: M) => cevir(m, dil);
  const y = yazi[dil];
  const ad = p ? (p.elle ? c(p.elle.baslik) : p.ad) : undefined;
  // İngilizce sayfada GitHub'daki Türkçe açıklama gösterilmez.
  const aciklama = p?.aciklama && (dil === "tr" || !/[çğıöşüÇĞİÖŞÜ]/.test(p.aciklama)) ? p.aciklama : y.aciklamaYok;
  const durum = p?.elle?.durum ?? (p?.canli ? "canli" : undefined);
  const alan = p?.elle?.teknolojiler ?? (p?.dil ? [p.dil] : []);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (p && !ref.current!.open) ref.current!.showModal(); }, [p]);
  return (
    <dialog ref={ref} onClose={kapat} onClick={e => e.target === e.currentTarget && e.currentTarget.close()}
      aria-label={ad} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl bg-bej p-0 text-koyu">
      {p && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-semibold text-gul">{durum && y.durum[durum]}</p>
            <button onClick={() => ref.current!.close()} aria-label={y.kapat} className="rounded-full bg-soft p-2"><X size={18} /></button>
          </div>
          <h3 className="mt-2 font-baslik text-3xl">{ad}</h3>
          {p.elle?.gorsel && <img src={`./projeler/${p.elle.gorsel.ad}.webp`} alt={c(p.elle.gorsel.alt)} width={p.elle.gorsel.en} height={p.elle.gorsel.boy} className="mt-4 h-auto w-full rounded-2xl border border-soft" />}
          <p className="mt-4 text-sm leading-relaxed">{p.elle ? c(p.elle.sorun) : aciklama}</p>
          {p.elle && <p className="mt-3 text-sm leading-relaxed">{c(p.elle.pay)}</p>}
          <ul className="mt-4 flex flex-wrap gap-2 text-xs">{alan.map(x => <li key={c(x)} className="rounded-full bg-soft px-3 py-1">{c(x)}</li>)}</ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {p.canli && <a href={p.canli} target="_blank" rel="noreferrer" className={`${buton} bg-gul text-white`}>{y.canliAc} <ArrowUpRight size={16} /></a>}
            <a href={p.link} target="_blank" rel="noreferrer" className={`${buton} ${p.canli ? "bg-soft" : "bg-gul text-white"}`}>{y.incele} <ArrowUpRight size={16} /></a>
          </div>
        </div>
      )}
    </dialog>
  );
}
