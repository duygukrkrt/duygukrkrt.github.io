import { useState } from "react";
import { ArrowUpRight, Flower2 } from "lucide-react";
import { kisi, yazi } from "../data/site";
import type { Dil } from "../data/types";
import { Belir, Sus, kap, buton } from "../components/ui";

export default function Hero({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const [fotoYok, setFotoYok] = useState(!FOTO_VAR);
  return (
    <section id="home" className={`${kap} relative grid items-center gap-10 py-14 md:grid-cols-[3fr_2fr] md:py-20`}>
      <Sus className="right-4 top-4 h-8 w-8" yildiz />
      <Sus className="bottom-6 left-1/2 h-6 w-6 [animation-delay:-3s]" />
      <Belir>
        <p className="inline-block rounded-full bg-[#e3d5ee] px-4 py-1 text-xs font-semibold text-[#5b3f8f]">{y.hosgeldin}</p>
        <h1 className="mt-5 font-baslik text-5xl sm:text-6xl">{y.selam}</h1>
        <p className="mt-3 font-baslik text-3xl text-gul">{y.unvan}</p>
        <p className="mt-4 max-w-md">{y.giris}</p>
        <a href="#projects" className={`${buton} mt-7 bg-gul text-white`}>{y.kesfet} <ArrowUpRight size={16} /></a>
      </Belir>
      <div className="flex min-h-96 flex-col items-center justify-center rounded-[2rem] bg-soft p-8 text-center">
        {fotoYok ? <Flower2 aria-hidden size={72} strokeWidth={1.2} className="suzul text-gul" />
          : <img src={kisi.foto} alt={kisi.ad} onError={() => setFotoYok(true)} className="aspect-[4/5] w-full max-w-64 rounded-t-full object-cover" />}
        <div>
          <p className="mt-6 font-baslik text-3xl">{y.zihin}</p>
          <p className="mt-2 text-sm">{y.slogan}</p>
          <p className="mt-4 inline-block rounded-full bg-gri/40 px-4 py-1 text-xs font-semibold">{y.yil}</p>
        </div>
      </div>
    </section>
  );
}
