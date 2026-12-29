import type { ReactNode } from "react";

export const kap = "mx-auto w-full max-w-[1320px] px-5 sm:px-[4vw] xl:px-14";
export const baglanti = "inline-block py-2.5 font-semibold underline underline-offset-[5px]";

export const Baslik = ({ children }: { children: ReactNode }) =>
  <h2 className="mb-8 text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance">{children}</h2>;

export const Dis = ({ href, children, className = "text-buz" }: { href: string; children: ReactNode; className?: string }) =>
  <a href={href} target="_blank" rel="noreferrer" className={`${baglanti} ${className}`}>{children}</a>;
