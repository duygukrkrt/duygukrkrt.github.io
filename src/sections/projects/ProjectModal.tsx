import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { yazi } from "../../data/site";
import { cevir, type Dil, type M, type Proje } from "../../data/types";
import { buton } from "../../components/ui";

export default function ProjectModal({ p, kapat, dil }: { p: Proje | null; kapat: () => void; dil: Dil }) {
  const c = (m: M) => cevir(m, dil);
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (p && !ref.current!.open) ref.current!.showModal(); }, [p]);
  return (
    <dialog ref={ref} onClose={kapat} onClick={e => e.target === e.currentTarget && e.currentTarget.close()}
      aria-label={p ? c(p.ad) : undefined} className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-3xl bg-bej p-0 text-koyu">
      {p && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <p className="text-xs font-semibold text-gul">{c(p.etiket)}</p>
            <button onClick={() => ref.current!.close()} aria-label={yazi[dil].kapat} className="rounded-full bg-soft p-2"><X size={18} /></button>
          </div>
          <h3 className="mt-2 font-baslik text-3xl">{c(p.ad)}</h3>
          <p className="mt-4 text-sm leading-relaxed">{c(p.aciklama)}</p>
          <ul className="mt-4 flex flex-wrap gap-2 text-xs">{p.alan.map(x => <li key={c(x)} className="rounded-full bg-soft px-3 py-1">{c(x)}</li>)}</ul>
          {p.link && <a href={p.link} target="_blank" rel="noreferrer" className={`${buton} mt-6 bg-gul text-white`}>{yazi[dil].incele} <ArrowUpRight size={16} /></a>}
        </div>
      )}
    </dialog>
  );
}
