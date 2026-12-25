import { ArrowUpRight } from "lucide-react";
import { yazi } from "../../data/site";
import { cevir, type Dil, type M, type Proje } from "../../data/types";
import Kapak from "./Kapak";

export default function ProjectCard({ p, i, ac, dil }: { p: Proje; i: number; ac: () => void; dil: Dil }) {
  const c = (m: M) => cevir(m, dil);
  const y = yazi[dil];
  const ad = p.elle ? c(p.elle.baslik) : p.ad;
  const durum = p.elle?.durum ?? (p.canli ? "canli" : undefined);
  const alan = p.elle ? p.elle.teknolojiler.slice(0, i ? 3 : 5) : p.dil ? [p.dil] : [];
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-soft bg-white/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-vurgu/20">
      <Kapak p={p} i={i} dil={dil} />
      <div className="flex flex-1 flex-col p-5">
        {durum && <p className="text-xs font-semibold text-gul">{y.durum[durum]}</p>}
        <h3 className="mt-2 font-baslik text-2xl wrap-anywhere">{ad}</h3>
        {p.elle?.kisa && <p className="mt-2 text-sm">{c(p.elle.kisa)}</p>}
        <ul className="mb-4 mt-3 flex flex-wrap gap-2 text-xs">
          {alan.map(x => <li key={c(x)} className="rounded-full bg-zemin px-3 py-1">{c(x)}</li>)}
        </ul>
        <button onClick={ac} className="mt-auto inline-flex items-center gap-1 self-start text-sm font-semibold text-gul after:absolute after:inset-0">
          {y.detay} <ArrowUpRight size={16} /><span className="sr-only">: {ad}</span>
        </button>
      </div>
    </article>
  );
}
