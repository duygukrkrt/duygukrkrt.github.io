import { useEffect, useState } from "react";
import type { Dil } from "../data/types";

const kayitliDil = (): Dil => { try { return localStorage.getItem("dil") === "en" ? "en" : "tr"; } catch { return "tr"; } };

// Seçilen dili tutar ve tarayıcıda hatırlar.
export function useDil() {
  const [dil, setDil] = useState<Dil>(kayitliDil);
  useEffect(() => {
    document.documentElement.lang = dil;
    document.title = `Duygu Karakurt | ${dil === "tr" ? "Portfolyo" : "Portfolio"}`;
    try { localStorage.setItem("dil", dil); } catch { /* tarayıcı izin vermezse seçim saklanmaz */ }
  }, [dil]);
  return [dil, setDil] as const;
}
