import { useState } from "react";
import { yazi } from "../../data/site";
import { projeler } from "../../data/projects";
import type { Dil, Proje } from "../../data/types";
import { Baslik, Belir, kap } from "../../components/ui";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function Projects({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const [secili, setSecili] = useState<Proje | null>(null);
  return (
    <>
      <section id="projects" className="bg-bej">
        <div className={`${kap} py-16`}>
          <Baslik no="04">{y.projeler}</Baslik>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {projeler.map((p, i) => <Belir key={i} className="flex"><ProjectCard dil={dil} p={p} i={i} ac={() => setSecili(p)} /></Belir>)}
          </div>
        </div>
      </section>
      <ProjectModal dil={dil} p={secili} kapat={() => setSecili(null)} />
    </>
  );
}
