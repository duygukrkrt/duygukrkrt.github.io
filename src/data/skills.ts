import { ID } from "./projects";
import type { M } from "./types";

/** nerede: kullanıldığı repolar (GitHub numarası). "site" bu portfolyodur. */
export type Beceri = { ad: M; nerede?: (number | "site")[] };

export const beceriler: { baslik: M; liste: Beceri[] }[] = [
  { baslik: { tr: "Programlama", en: "Programming" }, liste: [
    { ad: "Python", nerede: [ID.notesAssistant, ID.engelRadar, ID.phishingDetector] },
    { ad: "JavaScript", nerede: [ID.saklica, ID.webLab] },
    { ad: "HTML5, CSS3", nerede: [ID.saklica, ID.webLab] },
    { ad: "C" },
    { ad: "C# (Windows Forms, OOP)" }] },
  { baslik: "Web", liste: [
    { ad: "React, TypeScript", nerede: ["site"] },
    { ad: "Vite, Tailwind CSS", nerede: ["site"] },
    { ad: "IndexedDB, Service Worker", nerede: [ID.saklica] },
    { ad: "WordPress" },
    { ad: "OpenCart" }] },
  { baslik: { tr: "Yapay zekâ", en: "AI" }, liste: [
    { ad: "Ollama", nerede: [ID.notesAssistant] },
    { ad: "Gemini API, Streamlit", nerede: [ID.engelRadar] },
    { ad: { tr: "Prompt tasarımı", en: "Prompt design" }, nerede: [ID.modelKarsilastirma] }] },
  { baslik: { tr: "Siber güvenlik", en: "Cybersecurity" }, liste: [
    { ad: { tr: "URL analizi", en: "URL analysis" }, nerede: [ID.phishingDetector] },
    { ad: { tr: "Web uygulama güvenliği", en: "Web application security" } },
    { ad: { tr: "Bilgi toplama (recon)", en: "Reconnaissance" } },
    { ad: { tr: "HTTP analizi (cURL)", en: "HTTP analysis (cURL)" } }] },
  { baslik: { tr: "Araçlar", en: "Tools" }, liste: [
    { ad: "GitHub Actions", nerede: ["site", ID.saklica] },
    { ad: "Playwright", nerede: [ID.saklica] },
    { ad: "Jupyter Notebook", nerede: [ID.pythonKamp] },
    { ad: "Git, VS Code, XAMPP" }] }
];
