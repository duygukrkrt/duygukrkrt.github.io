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
      tr: "Öğrenciler link ve notları kaydedip unutuyor. Saklıca her kartta neden sakladığını sorar, seçtiğin gün kartı önüne getirir ve hâlâ lazım olup olmadığını sorar.",
      en: "Students save links and notes, then forget them. Saklıca asks why you are keeping each card, brings it back on the day you choose and asks whether you still need it."
    },
    pay: {
      tr: "Fikir, kapsam ve ürün kararları bana ait. Gelen geri bildirimleri değerlendirip tasarımı yeniledim, veriyi sunucuya göndermeme kararını verdim. Kodu yapay zekâ desteğiyle geliştirdim.",
      en: "The idea, scope and product decisions are mine. I reviewed user feedback, redesigned the app around it and decided to keep all data off servers. I developed the code with AI assistance."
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
      tr: "Kendi notlarına soru sorarken notları bir bulut servisine göndermek gerekmesin. Bilgisayarda çalışan model, gerektiğinde notlarda arama yapan tek bir aracı çağırıp cevap veriyor.",
      en: "Asking questions about your own notes should not require sending them to a cloud service. A model running on your computer calls a single search tool when it needs the notes, then answers."
    },
    pay: {
      tr: "Yerel modeli gerçek bir araca bağladım. Aracı salt okunur tuttum, notlar klasörüyle sınırladım ve her çağrıyı kayda aldım. Kodu yapay zekâ desteğiyle geliştirdim, kendi bilgisayarımda gerçek modelle denedim.",
      en: "I connected a local model to a real tool, kept that tool read-only and inside the notes folder, and logged every call. I developed the code with AI assistance and tested it with a real model on my own computer."
    },
    teknolojiler: ["Python", "Ollama", { tr: "Araç çağırma", en: "Tool calling" }, "unittest"],
    cikti: `2026-12-25T05:44:48+03:00 tool="search_notes" arguments={"keyword": "commits"} results=0

2026-12-25T05:46:27+03:00 tool="search_notes" arguments={"keyword": "commit"} results=1

2026-12-25T05:49:30+03:00 tool="search_notes" arguments={"keyword": "commits"} results=1 searched_for="commit"`
  },
  [ID.engelRadar]: {
    baslik: "EngelRadar AI",
    etiket: "Hacktoberfest Hackathon (MLH x GDG)",
    one: 3,
    kisa: { tr: "Şehirdeki erişim engellerini fotoğraftan raporlayan uygulama", en: "An app that reports accessibility barriers in the city from a photo" },
    durum: "prototip",
    sorun: {
      tr: "Bozuk kaldırım veya kapalı rampa gibi engelleri belediyeye bildirmek zahmetli. Fotoğraf ve konumdan sorun türü, risk puanı ve dilekçe metni üretip belediye panelinde listeliyor.",
      en: "Reporting barriers such as broken pavements or blocked ramps to a municipality is tedious. The app turns a photo and a location into an issue type, a risk score and a petition, then lists it on a municipal dashboard."
    },
    pay: {
      tr: "6 saatlik hackathonda takım olarak geliştirdik. Kodu ve belgeleri bu repoda ben yayımladım.",
      en: "We built it as a team in a 6-hour hackathon. I published the code and documentation in this repository."
    },
    teknolojiler: ["Python", "Streamlit", "Gemini API", "Pandas", "Pillow"],
    gorsel: {
      ad: "engelradar", en: 1400, boy: 1050,
      alt: { tr: "EngelRadar AI belediye paneli: bildirim sayıları ve risk puanlı bildirim tablosu", en: "EngelRadar AI municipal dashboard in Turkish: report counts and a table of reports with risk scores" },
      not: { tr: "Belediye paneli, koddaki örnek kayıtlarla", en: "Municipal dashboard with the sample records in the code (Turkish interface)" }
    }
  },
  [ID.modelKarsilastirma]: {
    baslik: { tr: "Model Karşılaştırma", en: "AI Model Comparison" },
    durum: "gelistiriliyor",
    sorun: {
      tr: "Hangi yapay zekâ modeli hangi işte ve hangi prompt yöntemiyle daha iyi? 4 farklı görev, 4 prompt yöntemiyle 5 modele yaptırılıp aynı ölçütlerle karşılaştırılıyor.",
      en: "Which AI model does better at which task, and with which prompting method? Five models get four tasks with four prompting methods each, and the results are compared on the same criteria."
    },
    pay: {
      tr: "Görevleri ve prompt yöntemlerini belirledim, modellerin çıktılarını topladım. Puanlama taslak halinde, sonuçları henüz yazmadım.",
      en: "I defined the tasks and prompting methods and collected the model outputs. Scoring is still a draft and I have not written the conclusions yet."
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
    etiket: { tr: "Siber güvenlik", en: "Cybersecurity" },
    durum: "gelistiriliyor",
    sorun: {
      tr: "Oltalama bağlantılarını adresin kendisinden tanımak. Proje henüz geliştirme aşamasında: şu an adresten özellik çıkarıyor, tespit yapan makine öğrenmesi modeli henüz yok.",
      en: "Recognising phishing links from the address itself. The project is still in development: it currently extracts features from a URL, and the machine learning model that will do the detection does not exist yet."
    },
    pay: {
      tr: "Uzunluk, nokta ve tire sayısı, @ işareti, IP adresi ve şüpheli kelime özelliklerini çıkaran Python kodunu yazdım.",
      en: "I wrote the Python code that extracts length, dot and hyphen counts, the @ sign, IP addresses and suspicious words."
    },
    teknolojiler: ["Python", { tr: "URL analizi", en: "URL analysis" }]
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
  const ders = hepsi.filter(p => (p.elle ? p.elle.ders : dersMi(p))).sort(yeniOnce);
  const projeler = hepsi.filter(p => !ders.includes(p));
  const one = projeler.filter(p => p.elle?.one).sort((a, b) => a.elle!.one! - b.elle!.one!);
  return { one, diger: projeler.filter(p => !one.includes(p)).sort(yeniOnce), ders };
}
