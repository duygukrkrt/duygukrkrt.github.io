import type { M } from "./types";

export const beceriler: { baslik: M; liste: M[] }[] = [
  { baslik: { tr: "Programlama", en: "Programming" }, liste: ["Python", "C", "C# (Windows Forms, OOP)", "JavaScript", "HTML5", "CSS3"] },
  { baslik: "Web", liste: ["React", "TypeScript", "Vite", "Tailwind CSS", "WordPress", "OpenCart"] },
  { baslik: { tr: "Siber Güvenlik", en: "Cybersecurity" }, liste: [
    { tr: "Web Uygulama Güvenliği", en: "Web Application Security" },
    { tr: "Bilgi Toplama (Recon)", en: "Reconnaissance" },
    { tr: "HTTP Analizi (cURL)", en: "HTTP Analysis (cURL)" }] },
  { baslik: { tr: "Araçlar", en: "Tools" }, liste: ["Git & GitHub", "VS Code", "Jupyter Notebook", "Ollama", "XAMPP"] }
];
