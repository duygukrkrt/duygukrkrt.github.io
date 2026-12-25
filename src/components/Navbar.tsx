import { motion, useScroll } from "motion/react";
import { yazi } from "../data/site";
import type { Dil } from "../data/types";
import { kap } from "./ui";

const bolumler = ["home", "about", "skills", "projects", "journey", "contact"];

export default function Navbar({ dil, setDil }: { dil: Dil; setDil: (d: Dil) => void }) {
  const y = yazi[dil];
  const { scrollYProgress } = useScroll();
  return (
    <header className="sticky top-0 z-20 border-b border-soft bg-zemin/95">
      <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="absolute inset-x-0 top-0 h-1 origin-left bg-gul" />
      <nav className={`${kap} flex flex-wrap items-center justify-between gap-x-4 py-3`}>
        <a href="#home" className="mr-auto font-baslik text-2xl">duygu</a>
        <span className="hidden rounded-full bg-[#dde5da] px-3 py-1 text-xs font-semibold text-[#3f6b3f] min-[360px]:inline lg:order-last">{y.rozet}</span>
        <div role="group" aria-label="Dil / Language" className="flex rounded-full border border-soft bg-white/70 p-0.5 text-xs font-semibold lg:order-last">
          {(["tr", "en"] as const).map(d => (
            <button key={d} onClick={() => setDil(d)} aria-pressed={dil === d} className={`rounded-full px-2.5 py-1 ${dil === d ? "bg-gul text-white" : ""}`}>{d.toUpperCase()}</button>
          ))}
        </div>
        <div className="mt-2 grid w-full grid-cols-3 text-center text-xs sm:flex sm:justify-between lg:mt-0 lg:w-auto lg:gap-5 lg:text-sm">
          {bolumler.map((id, i) => <a key={id} href={`#${id}`} className="py-1 hover:text-gul">{y.menu[i]}</a>)}
        </div>
      </nav>
    </header>
  );
}
