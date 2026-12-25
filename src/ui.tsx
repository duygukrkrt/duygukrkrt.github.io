import type { ReactNode } from "react";
import { yazi } from "./data/metinler";
import type { Dil, Durum } from "./data/types";

export const kap = "mx-auto w-full max-w-6xl px-5 sm:px-8";

/** Başka siteye giden bağlantı */
export function Dis({ href, dil, className = "", children, ad }: { href: string; dil: Dil; className?: string; children: ReactNode; ad?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}<span className="sr-only">{ad && `: ${ad}`} ({yazi[dil].yeniSekme})</span>
    </a>
  );
}

export const birincil = "inline-flex min-h-11 items-center rounded-md bg-pembe px-3.5 sm:px-5 py-2 font-semibold text-white hover:bg-murekkep";
export const ikincil = "inline-flex min-h-11 items-center rounded-md border border-murekkep/30 px-3.5 sm:px-5 py-2 font-semibold hover:border-murekkep hover:bg-murekkep hover:text-white";
export const baglanti = "inline-flex min-h-11 items-center font-semibold text-pembe underline decoration-1 underline-offset-4 hover:text-murekkep";

export function Baslik({ children }: { children: ReactNode }) {
  return <h2 className="text-3xl font-bold sm:text-4xl">{children}</h2>;
}

// Durum yalnızca renkle değil, işaretin doluluğuyla ve yazıyla da ayrılır.
const isaret: Record<Durum, string> = {
  canli: "bg-pembe",
  prototip: "bg-[linear-gradient(90deg,var(--color-pembe)_50%,transparent_50%)]",
  gelistiriliyor: ""
};

export function DurumEtiketi({ durum, dil }: { durum: Durum; dil: Dil }) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span aria-hidden className={`size-3 rounded-full border-2 border-pembe ${isaret[durum]}`} />{yazi[dil].durum[durum]}
    </span>
  );
}
