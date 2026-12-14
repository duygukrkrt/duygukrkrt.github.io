import { MapPin } from "lucide-react";
import { kisi, yazi } from "../data/site";
import { cevir, type Dil, type M } from "../data/types";
import { Baslik, Belir, kap } from "../components/ui";

export default function About({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const c = (m: M) => cevir(m, dil);
  return (
    <section id="about" className="bg-bej">
      <Belir className={`${kap} py-16`}>
        <Baslik no="02">{y.hakkimda}</Baslik>
        <div className="grid gap-10 md:grid-cols-[3fr_2fr]">
          <div>
            <p>{y.bio}</p>
            <p className="mt-4">{y.staj}</p>
            <p className="mt-5 flex items-center gap-2 text-sm"><MapPin size={16} className="text-gul" /> {c(kisi.konum)}</p>
          </div>
          <div>
            <p className="font-baslik text-xl">{y.ilgi}</p>
            <ul className="mt-3 flex flex-wrap gap-2 text-sm">
              {y.ilgiler.map(x => <li key={x} className="rounded-full bg-soft px-4 py-2">{x}</li>)}
            </ul>
            <p className="mt-6 font-baslik text-xl">{y.diller}</p>
            <p className="mt-2 text-sm">{y.dilDetay}</p>
          </div>
        </div>
      </Belir>
    </section>
  );
}
