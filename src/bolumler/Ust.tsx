import { yazi } from "../data/metinler";
import type { Dil } from "../data/types";
import { kap } from "../ui";

export default function Ust({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const diger = dil === "tr" ? "en" : "tr";
  const link = "inline-flex min-h-11 items-center hover:text-pembe hover:underline underline-offset-4";
  return (
    <header className="border-b border-cizgi bg-zemin md:sticky md:top-0 md:z-10">
      <a href="#icerik" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-20 focus:bg-white focus:p-3">{y.atla}</a>
      <div className={`${kap} flex items-center gap-4 py-2 text-[0.95rem] md:gap-7`}>
        <a href={dil === "tr" ? "/" : "/en/"} className="mr-auto inline-flex min-h-11 items-center font-bold">Duygu Karakurt</a>
        <nav aria-label={y.menuAdi}>
          <ul className="flex gap-4 md:gap-7">
            {(["hakkimda", "projeler", "yetenekler", "yolculuk", "iletisim"] as const).map(id => (
              <li key={id} className={id !== "projeler" && id !== "iletisim" ? "hidden md:block" : ""}><a href={`#${id}`} className={link}>{y.menu[id]}</a></li>
            ))}
          </ul>
        </nav>
        <a href={dil === "tr" ? "/en/" : "/"} lang={diger} hrefLang={diger} className={`${link} border-l border-cizgi pl-4 font-semibold text-pembe sm:pl-7`}>
          <span className="sm:hidden" aria-hidden>{diger.toUpperCase()}</span><span className="sr-only sm:not-sr-only">{y.digerDil}</span>
        </a>
      </div>
    </header>
  );
}
