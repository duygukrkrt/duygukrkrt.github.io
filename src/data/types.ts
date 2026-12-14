export type Dil = "tr" | "en";
export type M = string | { tr: string; en: string };

export type Proje = { ad: M; etiket: M; aciklama: M; alan: M[]; link?: string; gorsel?: string };

export const cevir = (m: M, dil: Dil) => (typeof m === "string" ? m : m[dil]);
