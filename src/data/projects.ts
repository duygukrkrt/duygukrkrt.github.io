import type { Elle, Proje, Repo } from "./types";

// Hangi repoların görüneceğine GitHub karar verir (public/repolar.json).
// Buradaki metinler reponun değişmeyen GitHub numarasına bağlıdır. Bu yüzden
// repo yeniden adlandırılsa da metin kaybolmaz ve proje iki kez görünmez.
// Numara: https://api.github.com/repos/duygukrkrt/<repo-adi> adresindeki "id".
export const ID = {
  saklica: 1496822748,
  notesAssistant: 1507855399,
  engelRadar: 1432255394,
  modelKarsilastirma: 1505369883,
  phishingDetector: 1489056449,
  webLab: 1404494981,
  pythonKamp: 1300540983
};

export const elle: Record<number, Elle> = {
  [ID.saklica]: {
    baslik: "Saklıca",
    etiket: "NEXA Fellowship",
    one: 1,
    kisa: { tr: "Kaydedip unuttuğun link ve notları geri getiren kart kutusu", en: "A card box that brings back the links and notes you saved and forgot" },
    durum: "canli",
    sorun: {
      tr: "Kart eklerken neden sakladığını sorar, seçtiğin gün önüne getirir. Hesap istemez, kartların tarayıcında kalır.",
      en: "It asks why you are keeping each card and brings it back on the day you choose. No account needed, your cards stay in your browser."
    },
    pay: {
      tr: "Fikri ve kapsamı ben belirledim, ilk kullanıcı geri bildirimlerine göre tasarımı baştan yeniledim.",
      en: "I set the idea and the scope, then redesigned the app around the first user feedback."
    },
    teknolojiler: ["JavaScript", "HTML", "CSS", "IndexedDB", "Service Worker", "Playwright", "GitHub Actions"],
    gorsel: {
      ad: "saklica", en: 1400, boy: 1050,
      alt: { tr: "Saklıca ana ekranı: bugün dönülecek kart, saklama nedeni ve seçenekler", en: "Saklıca home screen in Turkish: today's card, the reason it was saved and the available actions" },
      not: { tr: "Canlı uygulama, örnek kartlarla", en: "The live app with its sample cards (Turkish interface)" }
    }
  },
  [ID.notesAssistant]: {
    baslik: "Notes Assistant",
    one: 2,
    kisa: { tr: "Notlarında arama yapabilen, bilgisayarında çalışan asistan", en: "An assistant that runs on your computer and can search your notes" },
    durum: "prototip",
    sorun: {
      tr: "Bilgisayarında çalışan bir model, sorunu cevaplamak için notlarında arama yapar. Notlar hiçbir yere gönderilmez.",
      en: "A model running on your own computer searches your notes to answer a question. The notes are not sent anywhere."
    },
    pay: {
      tr: "Aracı salt okunur tuttum ve her çağrıyı kayda aldım. Kayıtlar, çoğul yazılan kelimelerin bulunamadığını gösterdi; düzelttim.",
      en: "I kept the tool read-only and logged every call. The log showed that plural words were not found, so I fixed it."
    },
    teknolojiler: ["Python", "Ollama", { tr: "Araç çağırma", en: "Tool calling" }, "unittest"],
    // Kaynak: notes-assistant/docs/notes.md içindeki gerçek kayıt
    aramalar: [{ kelime: "commits", sonuc: 0 }, { kelime: "commit", sonuc: 1 }, { kelime: "commits", sonuc: 1, duzeldi: true }]
  },
  [ID.engelRadar]: {
    baslik: "EngelRadar AI",
    etiket: "Hacktoberfest Hackathon (MLH x GDG)",
    one: 3,
    kisa: { tr: "Şehirdeki erişim engellerini fotoğraftan raporlayan uygulama", en: "An app that reports accessibility barriers in the city from a photo" },
    durum: "prototip",
    sorun: {
      tr: "Bozuk kaldırım veya kapalı rampanın fotoğrafından sorun türünü, risk puanını ve dilekçe metnini çıkarır, belediye panelinde listeler.",
      en: "From a photo of a broken pavement or blocked ramp it works out the issue type, a risk score and a petition, then lists them on a municipal dashboard."
    },
    pay: {
      tr: "6 saatlik hackathonda takım olarak geliştirdik.",
      en: "We built it as a team in a 6-hour hackathon."
    },
    teknolojiler: ["Python", "Streamlit", "Gemini API", "Pandas", "Pillow"],
    gorsel: {
      ad: "engelradar", en: 940, boy: 800,
      alt: { tr: "EngelRadar AI belediye paneli: bildirim sayıları ve risk puanlı bildirim tablosu", en: "EngelRadar AI municipal dashboard in Turkish: report counts and a table of reports with risk scores" },
      not: { tr: "Belediye paneli, koddaki örnek kayıtlarla", en: "Municipal dashboard with the sample records in the code (Turkish interface)" }
    }
  },
  [ID.modelKarsilastirma]: {
    baslik: { tr: "Model Karşılaştırma", en: "AI Model Comparison" },
    kisa: { tr: "Aynı görevlerde beş yapay zekâ modelini karşılaştıran deney", en: "An experiment comparing five AI models on the same tasks" },
    durum: "gelistiriliyor",
    sorun: {
      tr: "5 yapay zekâ modeline aynı 4 görevi 4 farklı prompt yöntemiyle yaptırdım: 80 çıktı.",
      en: "I gave 5 AI models the same 4 tasks with 4 prompting methods each: 80 outputs."
    },
    pay: {
      tr: "Çıktılar hazır, puanlama sürüyor.",
      en: "The outputs are in, scoring is under way."
    },
    teknolojiler: [{ tr: "Prompt tasarımı", en: "Prompt design" }, "Python", "HTML", "SVG"],
    gorsel: {
      ad: "model-karsilastirma", en: 1200, boy: 438,
      alt: { tr: "Aynı gezi afişi isteğine farklı modellerin ürettiği afişler yan yana", en: "Posters produced by different models for the same trip poster request, side by side" },
      not: { tr: "Repodaki çıktılardan: aynı istek, farklı modeller", en: "Outputs from the repository: same request, different models" }
    }
  },
  [ID.phishingDetector]: {
    baslik: "Phishing Detector",
    kisa: { tr: "Oltalama bağlantılarını adresinden tanımayı hedefleyen araç", en: "A tool that aims to spot phishing links from their address" },
    etiket: { tr: "Siber güvenlik", en: "Cybersecurity" },
    durum: "gelistiriliyor",
    sorun: {
      tr: "Bir bağlantının oltalama olup olmadığını adresine bakarak anlamayı hedefliyor.",
      en: "It aims to tell whether a link is a phishing link by looking at its address."
    },
    pay: {
      tr: "Adresten özellik çıkaran bölümü yazdım. Sırada bu özelliklerle karar verecek model var.",
      en: "I wrote the part that extracts features from the address. The model that will decide from them comes next."
    },
    teknolojiler: ["Python", { tr: "URL analizi", en: "URL analysis" }],
    // Reponun features.py dosyasındaki örnek adres ve gerçek çıktısı
    adres: { url: "http://secure-login.example.com/verify", uzunluk: 38, nokta: 2, tire: 1, kelime: 3 }
  },
  [ID.webLab]: {
    baslik: { tr: "Web Lab Dersleri", en: "Web Lab Exercises" },
    ders: true,
    sorun: { tr: "Web tasarımı lab dersindeki konuları uygulayarak pekiştirmek.", en: "Practising the topics from my web design lab course." },
    pay: { tr: "Haftalık HTML, CSS ve JavaScript alıştırmalarım.", en: "My weekly HTML, CSS and JavaScript exercises." },
    teknolojiler: ["HTML", "CSS", "JavaScript"]
  },
  [ID.pythonKamp]: {
    baslik: { tr: "Python Kampı Notları", en: "Python Bootcamp Notes" },
    ders: true,
    sorun: { tr: "Python temellerini düzenli ve tekrar edilebilir biçimde öğrenmek.", en: "Learning Python fundamentals in an organised way that is easy to revisit." },
    pay: { tr: "Atıl Samancıoğlu'nun kampını izlerken tuttuğum notlar ve çözdüğüm alıştırmalar.", en: "The notes I took and the exercises I solved while following Atıl Samancıoğlu's bootcamp." },
    teknolojiler: ["Python", "Jupyter Notebook"]
  }
};

/** Elle bilgisi olmayan repo, adı veya konusu ders notuna benziyorsa ikinci gruba girer. */
const dersMi = (r: Repo) => r.konular.includes("ders-notu") || /notlar|dersleri|kamp/i.test(r.ad);

const yeniOnce = (a: Proje, b: Proje) => b.guncelleme.localeCompare(a.guncelleme);

export function grupla(repolar: Repo[]) {
  const hepsi: Proje[] = repolar.map(r => ({ ...r, elle: elle[r.id] }));
  const dersler = hepsi.filter(p => (p.elle ? p.elle.ders : dersMi(p))).sort(yeniOnce);
  const projeler = hepsi.filter(p => !dersler.includes(p))
    .sort((a, b) => (a.elle?.one ?? 99) - (b.elle?.one ?? 99) || yeniOnce(a, b));
  return { projeler, dersler };
}
