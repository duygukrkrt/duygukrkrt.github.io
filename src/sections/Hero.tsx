import { useState } from "react";
import { yazi } from "../data/site";
import type { Dil } from "../data/types";
import { kap } from "../components/ui";
import { ozellikCikar, parcala } from "../lib/baglanti";

const stil: Record<string, string> = {
  kelime: "rounded-[.1em] bg-buz px-[.1em] text-zemin",
  isaret: "text-yazi underline decoration-buz decoration-[.06em] underline-offset-[.12em]"
};

export default function Hero({ dil }: { dil: Dil }) {
  const y = yazi[dil];
  const [url, setUrl] = useState("http://secure-login.example.com/verify");
  const temiz = url.trim();
  const o = ozellikCikar(temiz);
  const evet = (b: boolean) => (b ? y.var : y.yok);
  const sayilar = [["uzunluk", o.uzunluk], ["nokta", o.nokta], ["tire", o.tire], ["kelime", o.kelime], ["at", evet(o.at)], ["ip", evet(o.ip)]] as const;
  return (
    <section id="home" className={`${kap} flex flex-col justify-between gap-8 pt-6 pb-8 lg:min-h-[min(860px,calc(100svh-68px))] lg:pt-10`}>
      <div className="grid items-end justify-between gap-6 lg:grid-cols-[auto_minmax(0,25em)] lg:gap-12">
        <h1 className="text-[clamp(2.8rem,6.2vw,5.75rem)] leading-[1.02] font-medium tracking-[-0.045em]">{y.unvan[0]}<br />{y.unvan[1]}</h1>
        <p className="text-soluk"><strong className="block text-[1.3rem] font-medium text-buz">{y.ben}</strong>{y.giris}</p>
      </div>
      <p className="min-h-[2.72em] text-[clamp(1.8rem,5.9vw,5.5rem)] leading-[1.36] font-medium tracking-[-0.045em] wrap-anywhere text-sonuk">
        {parcala(temiz).map((p, i) => p.tur === "duz" ? p.metin : <span key={i} className={stil[p.tur]}>{p.metin}</span>)}
      </p>
      <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <label htmlFor="url" className="mb-2.5 block font-medium">{y.baglanti}</label>
          <input id="url" type="text" inputMode="url" autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={160} value={url} onChange={e => setUrl(e.target.value)}
            className="min-h-[54px] w-full rounded-[10px] border border-[#5d7795] bg-yuzey px-4 text-base" />
          <div className="mt-2.5 flex flex-wrap gap-2 text-[15px]">
            {[["http://192.168.1.5/login", y.ornekIp], ["http://giris.banka.example.com/a@b", y.ornekAt]].map(([u, ad]) =>
              <button key={u} onClick={() => setUrl(u)} className="min-h-11 cursor-pointer rounded-[10px] border border-cizgi px-3.5 hover:border-buz">{ad}</button>)}
          </div>
        </div>
        <div>
          <dl className="grid grid-cols-3 gap-x-5 gap-y-3.5 sm:grid-cols-[repeat(6,auto)]">
            {sayilar.map(([k, d]) => <div key={k} className="flex flex-col-reverse justify-end"><dt className="text-sm leading-tight text-soluk">{y.ozellik[k]}</dt><dd className="text-[2rem] leading-tight font-medium text-buz">{d}</dd></div>)}
          </dl>
          <p className="mt-3.5 text-sm text-soluk">{y.aracNotu}</p>
        </div>
      </div>
    </section>
  );
}
