import type { Proje } from "./types";

// Yeni proje eklemek için listeye yeni bir blok ekle.
// Görsel için: gorsel: "resim.jpg" yaz ve dosyayı public/ klasörüne koy.
const yz = { tr: "Yapay zekâ", en: "Artificial intelligence" };

export const projeler: Proje[] = [
  { ad: { tr: "Akıllı Yol & Çukur Tespit Sistemi", en: "Smart Road & Pothole Detection System" },
    etiket: { tr: "UDHAM 5. Ar-Ge Fikir Yarışması", en: "UDHAM 5th R&D Idea Competition" },
    aciklama: {
      tr: "Aktif rotadaki kargo ve filo araçları üzerinden yol bozulmalarını ve çukurları gerçek zamanlı tespit ederek belediye ve karayolları bakım süreçlerine veri sağlayan akıllı ulaşım altyapı modeli.",
      en: "A smart transportation infrastructure model that detects road damage and potholes in real time using cargo and fleet vehicles on active routes, providing data for municipal and highway maintenance." },
    alan: [{ tr: "Akıllı ulaşım", en: "Smart transportation" }, { tr: "Ar-Ge", en: "R&D" }] },
  { ad: "DEPSUS",
    etiket: { tr: "UDHAM 4. Ar-Ge Fikir Yarışması", en: "UDHAM 4th R&D Idea Competition" },
    aciklama: {
      tr: "Marmara ve Çanakkale pilot bölgesi için Fizik Bilgilendirmeli Sinir Ağları (PINNs) tabanlı deniz enerjisi yatırım optimizasyon modeli.",
      en: "A marine energy investment optimization model based on Physics-Informed Neural Networks (PINNs) for the Marmara and Çanakkale pilot region." },
    alan: [yz, "PINNs", { tr: "Karar destek", en: "Decision support" }] },
  { ad: "DIDStaj",
    etiket: { tr: "TEKNOFEST Blockchain Kategorisi", en: "TEKNOFEST Blockchain Category" },
    aciklama: {
      tr: "Üniversite ve kurum staj sertifikalarının doğrulanabilir kimlik bilgileri (VC) ve merkeziyetsiz kimlik (DID) mimarisiyle güvenle teyit edilmesini sağlayan sistem tasarımı.",
      en: "A system design for securely verifying university and company internship certificates using verifiable credentials (VC) and decentralized identifiers (DID)." },
    alan: ["Blockchain", "DID", "VC"] },
  { ad: "EngelRadar AI", etiket: "Hacktoberfest Hackathon (MLH x GDG)",
    aciklama: {
      tr: "6 saatlik hackathonda takım çalışmasıyla geliştirilen, şehir içi erişilebilirlik engellerini tespit edip raporlamaya odaklanan yapay zekâ prototipi.",
      en: "An AI prototype built by our team in a 6-hour hackathon, focused on detecting and reporting urban accessibility barriers." },
    alan: ["Python", yz] },
  { ad: "Phishing Detector", etiket: { tr: "Güvenlik aracı", en: "Security tool" },
    aciklama: {
      tr: "Oltalama (phishing) bağlantılarını tespit etmeye yönelik Python tabanlı güvenlik uygulaması.",
      en: "A Python-based security application for detecting phishing links." },
    alan: ["Python", { tr: "Siber güvenlik", en: "Cybersecurity" }], link: "https://github.com/duygukrkrt/phishing-detector" },
  { ad: "MINIMIO", etiket: { tr: "E-ticaret", en: "E-commerce" },
    aciklama: {
      tr: "OpenCart ve XAMPP altyapısıyla yerelleştirilmiş e-ticaret mağaza projesi.",
      en: "A localized e-commerce store project built on OpenCart and XAMPP." },
    alan: ["OpenCart", "XAMPP"] },
    { ad: "PocketVault", etiket: "NEXA Fellowship · Hafta 2",
    aciklama: {
      tr: "Kaydettiklerini unutan öğrenciler için kart kutusu. Açılmayan kart zamanla solar. Bitirdiğin karta, ondan ne çıktığını tek cümleyle yazarsın. Boş vaktine sığan kartları filtrelersin.",
      en: "A card box for students who forget what they save. Unopened cards fade over time. When you finish a card, you write one sentence about what came out of it. You can filter the cards that fit your free time." },
    alan: ["JavaScript", "IndexedDB", { tr: "Öğrenci aracı", en: "Student tool" }],
    link: "https://duygukrkrt.github.io/pocketvault/" }
  
  
];
