import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { yazi } from "../../data/site";
import { grupla } from "../../data/projects";
import repolar from "../../../public/repolar.json";
import { cevir, type Dil, type Proje } from "../../data/types";
import { Baslik, Belir, kap } from "../../components/ui";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

const { projeler, dersler } = grupla(repolar);

export default function Projects({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const [secili, setSecili] = useState<Proje | null>(null);
  return (
    <>
      <section id="projects" className="bg-bej">
        <div className={`${kap} py-16`}>
          <Baslik no="04">{y.projeler}</Baslik>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projeler.map((p, i) => <Belir key={p.id} className={`flex ${i === 0 ? "sm:col-span-2" : ""}`}><ProjectCard dil={dil} p={p} i={i} ac={() => setSecili(p)} /></Belir>)}
          </div>
          {dersler.length > 0 && <>
            <h3 className="mt-14 font-baslik text-2xl">{y.dersler}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {dersler.map(p => (
                <li key={p.id}><a href={p.link} target="_blank" rel="noreferrer" className="flex h-full items-center justify-between gap-4 rounded-2xl bg-white/70 px-5 py-4 text-sm transition hover:bg-soft">
                  <span><b className="block font-semibold">{p.elle ? cevir(p.elle.baslik, dil) : p.ad}</b>{p.elle && cevir(p.elle.pay, dil)}</span><ArrowUpRight size={18} className="shrink-0 text-gul" />
                </a></li>
              ))}
            </ul>
          </>}
        </div>
      </section>
      <ProjectModal dil={dil} p={secili} kapat={() => setSecili(null)} />
    </>
  );
}
