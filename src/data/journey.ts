import type { M } from "./types";

type Kayit = { baslik: M; detay: M };

export const simdi: Kayit[] = [
  { baslik: { tr: "Kastamonu Üniversitesi", en: "Kastamonu University" },
    detay: { tr: "2025'te başladım, bilgisayar mühendisliği 2. sınıftayım.", en: "I started in 2025 and I'm in my second year of computer engineering." } },
  { baslik: { tr: "Siber Vatan Programı", en: "Siber Vatan Program" },
    detay: { tr: "Siber güvenlik eğitimi alıyor, laboratuvarda uygulama yapıyorum.", en: "I'm training in cybersecurity and practising in labs." } },
  { baslik: "Nexa Fellowship",
    detay: { tr: "Teknik görevler üzerinde çalışıyorum. Saklıca burada, ikinci haftanın görevi olarak başladı.", en: "I work on technical tasks. Saklıca started here as my week two task." } }
];

export const buguneKadar: Kayit[] = [
  { baslik: "Hacktoberfest Hackathon",
    detay: { tr: "Takımımla 6 saatte EngelRadar AI prototipini çıkardık.", en: "My team and I built the EngelRadar AI prototype in 6 hours." } },
  { baslik: { tr: "Fikir yarışmaları", en: "Idea competitions" },
    detay: { tr: "UDHAM 4. ve 5. Ar-Ge Fikir Yarışmaları ile TEKNOFEST Blockchain Kategorisi'ne fikirlerimle katıldım.", en: "I entered the UDHAM 4th and 5th R&D Idea Competitions and the TEKNOFEST Blockchain Category with my ideas." } },
  { baslik: { tr: "Kendi kendime", en: "On my own" },
    detay: { tr: "Python, veri yapıları ve algoritmalar, web programlama eğitimlerini çevrimiçi aldım.", en: "I took online courses in Python, data structures and algorithms, and web programming." } }
];

export const sirada: M = {
  tr: "Phishing Detector'a karar veren modeli eklemek ve model karşılaştırmamın puanlamasını bitirmek.",
  en: "Adding the model that makes the decision in Phishing Detector, and finishing the scoring of my AI model comparison."
};

export const donemler = { simdi: { tr: "Şimdi", en: "Now" }, once: { tr: "Bugüne kadar", en: "So far" }, sirada: { tr: "Sırada", en: "Next" } };
