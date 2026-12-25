export type Dil = "tr" | "en";
export type M = string | { tr: string; en: string };

export type Durum = "canli" | "prototip" | "gelistiriliyor";

/** public/repolar.json içindeki kayıt. scripts/repolari-cek.mjs üretir. */
export type Repo = { id: number; ad: string; aciklama: string | null; dil: string | null; guncelleme: string; link: string; canli: string | null; konular: string[] };

/** Bir repo için elle yazılan bilgiler. */
export type Elle = {
  baslik: M; etiket?: M; kisa?: M; sorun: M; pay: M; teknolojiler: M[]; durum?: Durum;
  /** 1 en başta olacak şekilde öne çıkarma sırası */
  one?: number;
  ders?: boolean;
  gorsel?: { ad: string; en: number; boy: number; alt: M; not: M };
  aramalar?: { kelime: string; sonuc: number; duzeldi?: boolean }[];
  adres?: { url: string; uzunluk: number; nokta: number; tire: number; kelime: number };
};

export type Proje = Repo & { elle?: Elle };

export const cevir = (m: M, dil: Dil) => (typeof m === "string" ? m : m[dil]);
