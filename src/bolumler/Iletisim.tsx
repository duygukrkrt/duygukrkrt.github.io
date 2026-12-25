import { yazi } from "../data/metinler";
import { kisi } from "../data/site";
import type { Dil } from "../data/types";
import { Dis, kap } from "../ui";

export default function Iletisim({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const link = "inline-flex min-h-11 items-center underline decoration-pembe-acik decoration-2 underline-offset-4 hover:text-pembe-acik";
  return (
    <footer id="iletisim" className="bg-koyu py-16 text-white sm:py-20">
      <div className={kap}>
        <h2 className="text-3xl font-bold sm:text-4xl">{y.iletisim}</h2>
        <p className="mt-4 max-w-xl text-lg text-[#d9ced7]">{y.ulas}</p>
        <a href={`mailto:${kisi.eposta}`} className={`${link} mt-8 text-xl font-semibold sm:text-3xl`}>{kisi.eposta}</a>
        <div className="mt-5 flex gap-7 text-lg">
          <Dis dil={dil} href={kisi.linkedin} className={link}>LinkedIn</Dis>
          <Dis dil={dil} href={kisi.github} className={link}>GitHub</Dis>
        </div>
        <p className="mt-12 flex flex-wrap gap-x-6 border-t border-white/20 pt-5 text-sm text-[#d9ced7]">
          <span className="inline-flex min-h-11 items-center">{kisi.ad}</span>
          <Dis dil={dil} href="https://github.com/duygukrkrt/duygukrkrt.github.io" className={link}>{y.kaynak}</Dis>
        </p>
      </div>
    </footer>
  );
}
