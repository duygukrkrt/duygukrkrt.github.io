import type { M } from "./types";

const devam = { tr: "Devam ediyor", en: "Ongoing" };

export const yolculuk: { baslik: M; zaman: M; detay: M }[] = [
  { baslik: { tr: "Üniversite", en: "University" }, zaman: { tr: "2025 – devam ediyor", en: "2025 – present" },
    detay: { tr: "Kastamonu Üniversitesi, Bilgisayar Mühendisliği (2. sınıf).", en: "Kastamonu University, Computer Engineering (2nd year)." } },
  { baslik: { tr: "Çevrimiçi eğitimler", en: "Online courses" }, zaman: { tr: "Kendi kendine öğrenme", en: "Self-learning" },
    detay: { tr: "100 Günlük Python Bootcamp, Python ile Veri Yapıları ve Algoritmalar, Web Programlama.", en: "100 Days Python Bootcamp, Data Structures and Algorithms with Python, Web Programming." } },
  { baslik: { tr: "Yarışmalar ve hackathon", en: "Competitions and hackathon" }, zaman: { tr: "Ar-Ge", en: "R&D" },
    detay: { tr: "UDHAM 4. ve 5. Ar-Ge Fikir Yarışmaları, TEKNOFEST Blockchain Kategorisi, Hacktoberfest Hackathon.", en: "UDHAM 4th and 5th R&D Idea Competitions, TEKNOFEST Blockchain Category, Hacktoberfest Hackathon." } },
  { baslik: { tr: "Siber Vatan Programı", en: "Siber Vatan Program" }, zaman: devam,
    detay: { tr: "Siber güvenlik eğitimi ve uygulamalı laboratuvar çalışmaları.", en: "Cybersecurity training and hands-on lab work." } },
  { baslik: "Nexa Fellowship", zaman: devam,
    detay: { tr: "Teknik görevler ve geliştirme programı.", en: "A program of technical tasks and development." } }
];
