import { Code2, Globe, ShieldCheck, Wrench } from "lucide-react";
import { yazi } from "../data/site";
import { beceriler } from "../data/skills";
import { cevir, type Dil, type M } from "../data/types";
import { Baslik, Belir, kap } from "../components/ui";

const ikonlar = [Code2, Globe, ShieldCheck, Wrench];

export default function Skills({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const c = (m: M) => cevir(m, dil);
  return (
    <section id="skills" className={`${kap} py-16`}>
      <Baslik no="03">{y.yetenekler}</Baslik>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {beceriler.map((b, i) => {
          const I = ikonlar[i % ikonlar.length];
          return (
            <Belir key={i} className="rounded-3xl border border-soft bg-white/70 p-5">
              <span className="inline-grid h-11 w-11 place-items-center rounded-2xl bg-zemin text-gul"><I size={22} /></span>
              <h3 className="mt-4 font-baslik text-xl">{c(b.baslik)}</h3>
              <ul className="mt-3 space-y-1 text-sm">{b.liste.map(x => <li key={c(x)}>{c(x)}</li>)}</ul>
            </Belir>
          );
        })}
      </div>
    </section>
  );
}
