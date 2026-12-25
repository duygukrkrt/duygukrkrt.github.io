import { Code2, Link2, Mail } from "lucide-react";
import { kisi, yazi } from "../data/site";
import type { Dil } from "../data/types";
import { Belir, Sus, kap, buton } from "../components/ui";

export default function Contact({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  return (
    <section id="contact" className="relative overflow-hidden bg-koyu text-bej">
      <Sus className="left-8 top-10 h-8 w-8" />
      <Sus className="bottom-10 right-10 h-7 w-7 [animation-delay:-2s]" yildiz />
      <Belir className={`${kap} py-20 text-center`}>
        <p className="text-sm font-semibold text-vurgu">06</p>
        <h2 className="font-baslik text-4xl sm:text-5xl">{y.iletisim}</h2>
        <p className="mt-4">{y.ulas}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a href={kisi.github} target="_blank" rel="noreferrer" className={`${buton} bg-soft text-koyu`}><Code2 size={16} /> GitHub</a>
          {kisi.linkedin && <a href={kisi.linkedin} target="_blank" rel="noreferrer" className={`${buton} bg-soft text-koyu`}><Link2 size={16} /> LinkedIn</a>}
          {kisi.eposta && <a href={`mailto:${kisi.eposta}`} className={`${buton} bg-soft text-koyu`}><Mail size={16} /> {y.eposta}</a>}
        </div>
        <p className="mt-4 text-sm text-gri">{kisi.eposta}</p>
      </Belir>
      <p className="pb-6 text-center text-xs text-gri">© {new Date().getFullYear()} {kisi.ad}</p>
    </section>
  );
}
