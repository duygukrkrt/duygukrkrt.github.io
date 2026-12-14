import { ArrowUpRight, Flower2 } from "lucide-react";
import { yazi } from "../../data/site";
import { cevir, type Dil, type M, type Proje } from "../../data/types";

const kapak = ["from-soft to-zemin", "from-bej to-soft", "from-gri/60 to-zemin"];

export default function ProjectCard({ p, i, ac, dil }: { p: Proje; i: number; ac: () => void; dil: Dil }) {
  const c = (m: M) => cevir(m, dil);
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-soft bg-white/70 transition duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl hover:shadow-vurgu/20">
      <div className={`grid h-36 place-items-center bg-gradient-to-br ${kapak[i % kapak.length]}`}>
        {p.gorsel ? <img src={p.gorsel} alt="" className="h-36 w-full object-cover" />
          : <Flower2 aria-hidden size={44} strokeWidth={1.3} className="text-gul transition duration-500 group-hover:rotate-45" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-gul">0{i + 1} · {c(p.etiket)}</p>
        <h3 className="mt-2 font-baslik text-2xl">{c(p.ad)}</h3>
        <ul className="mb-4 mt-3 flex flex-wrap gap-2 text-xs">
          {p.alan.map(x => <li key={c(x)} className="rounded-full bg-zemin px-3 py-1">{c(x)}</li>)}
        </ul>
        <button onClick={ac} className="mt-auto inline-flex items-center gap-1 self-start text-sm font-semibold text-gul after:absolute after:inset-0">
          {yazi[dil].detay} <ArrowUpRight size={16} /><span className="sr-only">: {c(p.ad)}</span>
        </button>
      </div>
    </article>
  );
}
