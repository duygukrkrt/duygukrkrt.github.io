import { ID } from "./projects";
import type { M } from "./types";

// Sayfadaki sabit yazılar. İletişim bilgileri site.ts dosyasındadır.
export const SITE = "https://duygukrkrt.github.io";

export const yazi = {
  tr: {
    baslik: "Duygu Karakurt | Yazılım mühendisliği ve siber güvenlik stajı",
    ozet: "Kastamonu Üniversitesi 2. sınıf bilgisayar mühendisliği öğrencisi Duygu Karakurt'un projeleri. Yazılım mühendisliği veya siber güvenlik stajı arıyor.",
    atla: "İçeriğe geç", menuAdi: "Ana menü", digerDil: "English", yeniSekme: "yeni sekmede açılır",
    menu: { projeler: "Projeler", yetenekler: "Yetenekler", yolculuk: "Yolculuk", iletisim: "İletişim" },
    kim: "Kastamonu Üniversitesi'nde 2. sınıf bilgisayar mühendisliği öğrencisiyim.",
    ariyorum: "Yazılım mühendisliği veya siber güvenlik stajı arıyorum.",
    epostaGonder: "E-posta gönder", oneCikan: "Öne çıkan projeler",
    projeler: "Projeler", digerProjeler: "Diğer projeler", ders: "Ders notları ve öğrenme",
    sorun: "Sorun", pay: "Benim payım", teknoloji: "Teknolojiler", durumu: "Durum", guncelleme: "Son güncelleme",
    durum: { canli: "Canlı", prototip: "Prototip", gelistiriliyor: "Geliştiriliyor" },
    canliAc: "Canlı siteyi aç", kod: "Kodu incele", ciktiNot: "Projenin gerçek modelle kaydedilen denemesinden, kısaltıldı",
    aciklamaYok: "Bu repo için henüz açıklama yazılmadı.", aciklamaTurkce: "",
    yetenekler: "Yetenekler", kanit: "Projelerimde kullandıklarım", ayrica: "Ayrıca çalıştığım konular ve araçlar", buSite: "Bu site",
    yolculuk: "Eğitim ve yolculuk",
    diller: "Diller", dilDetay: "Türkçe (ana dil), İngilizce (A2/B1, teknik okuma)", konum: "Konum", ilgi: "İlgi alanları", ilgiler: "Siber güvenlik, yapay zekâ, web geliştirme",
    iletisim: "Staj için bana yazın", ulas: "Yazılım mühendisliği ve siber güvenlik stajlarıyla ilgileniyorum. Bana e-postayla ulaşabilirsiniz."
  },
  en: {
    baslik: "Duygu Karakurt | Software engineering and cybersecurity internship",
    ozet: "Projects by Duygu Karakurt, a second-year computer engineering student at Kastamonu University looking for a software engineering or cybersecurity internship.",
    atla: "Skip to content", menuAdi: "Main menu", digerDil: "Türkçe", yeniSekme: "opens in a new tab",
    menu: { projeler: "Projects", yetenekler: "Skills", yolculuk: "Journey", iletisim: "Contact" },
    kim: "I'm a second-year computer engineering student at Kastamonu University.",
    ariyorum: "I'm looking for a software engineering or cybersecurity internship.",
    epostaGonder: "Send an email", oneCikan: "Featured projects",
    projeler: "Projects", digerProjeler: "More projects", ders: "Course notes and learning",
    sorun: "Problem", pay: "My part", teknoloji: "Technologies", durumu: "Status", guncelleme: "Last updated",
    durum: { canli: "Live", prototip: "Prototype", gelistiriliyor: "In development" },
    canliAc: "Open live site", kod: "View code", ciktiNot: "From the project's recorded run with a real model, shortened",
    aciklamaYok: "This repository does not have a description yet.", aciklamaTurkce: "The description of this repository is available in Turkish on GitHub.",
    yetenekler: "Skills", kanit: "Used in my projects", ayrica: "Other topics and tools I have worked with", buSite: "This site",
    yolculuk: "Education and journey",
    diller: "Languages", dilDetay: "Turkish (native), English (A2/B1, technical reading)", konum: "Location", ilgi: "Interests", ilgiler: "Cybersecurity, artificial intelligence, web development",
    iletisim: "Get in touch about an internship", ulas: "I'm interested in software engineering and cybersecurity internships. You can reach me by email."
  }
};

/** Repolardaki kodda gerçekten kullanılan beceriler ve kullanıldıkları yerler. "site" bu sitedir. */
export const kanitli: { ad: M; nerede: (number | "site")[] }[] = [
  { ad: "Python", nerede: [ID.notesAssistant, ID.engelRadar, ID.phishingDetector] },
  { ad: "JavaScript", nerede: [ID.saklica] },
  { ad: "HTML, CSS", nerede: [ID.saklica, ID.webLab] },
  { ad: "React, TypeScript, Vite, Tailwind CSS", nerede: ["site"] },
  { ad: { tr: "Yapay zekâ entegrasyonu (Ollama, Gemini API)", en: "AI integration (Ollama, Gemini API)" }, nerede: [ID.notesAssistant, ID.engelRadar] },
  { ad: "Streamlit, Pandas", nerede: [ID.engelRadar] },
  { ad: { tr: "Test (Playwright, node:test, unittest)", en: "Testing (Playwright, node:test, unittest)" }, nerede: [ID.saklica, ID.notesAssistant] },
  { ad: "Git, GitHub Actions, GitHub Pages", nerede: [ID.saklica, "site"] },
  { ad: "Jupyter Notebook", nerede: [ID.pythonKamp] }
];

export const ayrica: { baslik: M; liste: M }[] = [
  { baslik: { tr: "Siber güvenlik", en: "Cybersecurity" }, liste: {
    tr: "Web uygulama güvenliği, bilgi toplama (recon), HTTP analizi (cURL)",
    en: "Web application security, reconnaissance, HTTP analysis (cURL)" } },
  { baslik: { tr: "Programlama", en: "Programming" }, liste: "C, C# (Windows Forms, OOP)" },
  { baslik: { tr: "Web ve araçlar", en: "Web and tools" }, liste: "WordPress, OpenCart, XAMPP, VS Code" }
];

const devam = { tr: "Devam ediyor", en: "Ongoing" };

export const yolculuk: { baslik: M; zaman?: M; detay: M }[] = [
  { baslik: { tr: "Kastamonu Üniversitesi", en: "Kastamonu University" }, zaman: { tr: "2025 – devam ediyor", en: "2025 – present" },
    detay: { tr: "Bilgisayar Mühendisliği, 2. sınıf.", en: "Computer Engineering, second year." } },
  { baslik: { tr: "Siber Vatan Programı", en: "Siber Vatan Program" }, zaman: devam,
    detay: { tr: "Siber güvenlik eğitimi ve uygulamalı laboratuvar çalışmaları.", en: "Cybersecurity training and hands-on lab work." } },
  { baslik: "Nexa Fellowship", zaman: devam,
    detay: { tr: "Teknik görevler ve geliştirme programı.", en: "A program of technical tasks and development." } },
  { baslik: { tr: "Yarışmalar ve hackathon", en: "Competitions and hackathon" },
    detay: { tr: "UDHAM 4. ve 5. Ar-Ge Fikir Yarışmaları, TEKNOFEST Blockchain Kategorisi, Hacktoberfest Hackathon.", en: "UDHAM 4th and 5th R&D Idea Competitions, TEKNOFEST Blockchain Category, Hacktoberfest Hackathon." } },
  { baslik: { tr: "Çevrimiçi eğitimler", en: "Online courses" },
    detay: { tr: "100 Günlük Python Bootcamp, Python ile Veri Yapıları ve Algoritmalar, Web Programlama.", en: "100 Days Python Bootcamp, Data Structures and Algorithms with Python, Web Programming." } }
];
