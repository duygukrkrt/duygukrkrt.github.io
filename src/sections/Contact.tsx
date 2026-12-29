import { kisi, yazi } from "../data/site";
import type { Dil } from "../data/types";
import { Dis, baglanti, kap } from "../components/ui";

export default function Contact({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  return (
    <footer id="contact" className="bg-buz text-zemin [&_:focus-visible]:outline-zemin">
      <div className={`${kap} py-[clamp(2.75rem,5vw,4.75rem)]`}>
        <h2 className="text-[clamp(3.1rem,8vw,7.5rem)] leading-[1.02] font-medium tracking-[-0.045em]">{y.iletisim}</h2>
        <p className="mt-4">{y.ulas}</p>
        <p className="mt-3 flex flex-wrap gap-x-8 text-xl">
          {kisi.eposta && <a href={`mailto:${kisi.eposta}`} className={baglanti}>{y.eposta}</a>}
          {kisi.linkedin && <Dis href={kisi.linkedin} className="">LinkedIn</Dis>}
          <Dis href={kisi.github} className="">GitHub</Dis>
        </p>
        <p className="mt-10 text-sm">© {new Date().getFullYear()} {kisi.ad}</p>
      </div>
    </footer>
  );
}
