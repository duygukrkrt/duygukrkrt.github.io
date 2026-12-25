import { Flower2 } from "lucide-react";
import { yazi } from "../../data/site";
import { cevir, type Dil, type Proje } from "../../data/types";

const zemin = ["from-soft to-zemin", "from-bej to-soft", "from-gri/60 to-zemin"];

/** Kartın üst görseli: ekran görüntüsü, projenin gerçek çıktısı ya da ikon */
export default function Kapak({ p, i, dil }: { p: Proje; i: number; dil: Dil }) {
  const y = yazi[dil];
  const kutu = `h-52 shrink-0 overflow-hidden bg-gradient-to-br ${zemin[i % zemin.length]}`;
  const { gorsel: g, aramalar, adres: a } = p.elle ?? {};
  if (g) return (
    <div className={kutu}>
      <img src={`./projeler/${g.ad}.webp`} alt={cevir(g.alt, dil)} width={g.en} height={g.boy} loading="lazy"
        className={`h-full w-full ${g.en / g.boy > 2 ? "object-cover object-left" : "object-cover object-top"} transition duration-500 group-hover:scale-[1.03]`} />
    </div>
  );
  if (aramalar) return (
    <ul className={`${kutu} flex flex-col justify-center gap-2 px-5 text-sm`}>
      {aramalar.map((x, n) => (
        <li key={n} className={`flex justify-between gap-3 rounded-xl px-4 py-2 ${x.duzeldi ? "bg-gul text-white" : "bg-white/80"}`}>
          <span><b className="font-semibold">{x.kelime}</b>{x.duzeldi && ` ${y.duzeldi}`}</span><span className="whitespace-nowrap">{x.sonuc} {y.sonuc}</span>
        </li>
      ))}
    </ul>
  );
  if (a) return (
    <div className={`${kutu} flex flex-col justify-center px-5`}>
      <p className="rounded-xl bg-white/80 px-4 py-2 text-sm font-semibold wrap-anywhere">{a.url}</p>
      <dl className="mt-4 grid grid-cols-4 gap-2 px-1">
        {(["uzunluk", "nokta", "tire", "kelime"] as const).map(k => <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-xs leading-tight">{y.ozellik[k]}</dt><dd className="font-baslik text-2xl text-gul">{a[k]}</dd></div>)}
      </dl>
    </div>
  );
  return <div className={`${kutu} grid place-items-center`}><Flower2 aria-hidden size={44} strokeWidth={1.3} className="text-gul transition duration-500 group-hover:rotate-45" /></div>;
}
