import { yazi } from "../data/site";
import { elle } from "../data/projects";
import { beceriler, type Beceri } from "../data/skills";
import repolar from "../../public/repolar.json";
import { cevir, type Dil, type M } from "../data/types";
import { Baslik, kap } from "../components/ui";

const yayinda = new Set<number>(repolar.map(r => r.id));

export default function Skills({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const c = (m: M) => cevir(m, dil);
  // Silinen ya da gizlenen repo burada da anılmaz.
  const yerler = (b: Beceri) => (b.nerede ?? []).flatMap(n => n === "site" ? [y.buSite] : yayinda.has(n) ? [c(elle[n].baslik)] : []).join(", ");
  return (
    <section id="skills" className="bg-yuzey">
      <div className={`${kap} py-[clamp(3.5rem,7vw,6.5rem)]`}>
        <Baslik>{y.yetenekler}</Baslik>
        {beceriler.map((b, i) => (
          <div key={i} className="grid gap-x-12 gap-y-4 border-t border-cizgi py-6 lg:grid-cols-[14em_minmax(0,1fr)]">
            <h3 className="font-semibold text-buz">{c(b.baslik)}</h3>
            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2 xl:grid-cols-3">
              {b.liste.map(x => <li key={c(x.ad)}><span className="text-xl font-medium">{c(x.ad)}</span><span className="block text-soluk">{yerler(x)}</span></li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
