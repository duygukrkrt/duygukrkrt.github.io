import { kisi, yazi } from "../data/site";
import type { Dil } from "../data/types";
import { kap } from "./ui";

const bolumler = ["projects", "skills", "about", "contact"] as const;

export default function Navbar({ dil, setDil }: { dil: Dil; setDil: (d: Dil) => void }) {
  const y = yazi[dil];
  const diger = dil === "tr" ? "en" : "tr";
  return (
    <header className="sticky top-0 z-10 bg-zemin">
      <a href="#projects" className="sr-only focus:not-sr-only focus:absolute focus:bg-buz focus:p-3 focus:text-zemin">{y.atla}</a>
      <div className={`${kap} flex items-center gap-x-4 py-3 sm:gap-x-7`}>
        <a href="#home" className="mr-auto py-2.5 font-semibold">{kisi.ad}</a>
        <nav className="flex gap-x-4 sm:gap-x-7">
          {bolumler.map(id => <a key={id} href={`#${id}`} className={`py-2.5 hover:text-buz ${id === "projects" ? "max-[359px]:hidden" : id === "contact" ? "" : "max-md:hidden"}`}>{y.menu[id]}</a>)}
        </nav>
        <button onClick={() => setDil(diger)} aria-label={`${diger.toUpperCase()}: ${y.digerDil}`} lang={diger} className="min-h-11 min-w-11 cursor-pointer rounded-[10px] border border-cizgi font-semibold hover:border-buz">{diger.toUpperCase()}</button>
      </div>
    </header>
  );
}
