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
    adimlar: [
      { baslik: { tr: "Sorun", en: "Problem" }, metin: { tr: "İlk sürümü deneyenler neyin önemli olduğunu seçemedi. Üstteki sayaçlar kartların önüne geçiyordu.", en: "People who tried the first version could not tell what mattered. The counters at the top got in the way of the cards." } },
      { baslik: { tr: "Payım", en: "My part" }, metin: { tr: "Fikri ve kapsamı ben belirledim. Geri bildirimden sonra sayaçları kaldırdım, ana sayfayı bugünün kartıyla başlattım.", en: "I set the idea and the scope. After the feedback I removed the counters and made the home page start with today's card." } },
      { baslik: { tr: "Bedeli", en: "Trade-off" }, metin: { tr: "Sunucu ve hesap yok, kartlar tarayıcıda kalıyor. Bu yüzden bildirim gönderemiyor, yerine takvime aktarma var.", en: "There is no server or account, so the cards stay in the browser. That means no notifications, but you can export to a calendar." } }
    ],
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
    adimlar: [
      { baslik: { tr: "Sorun", en: "Problem" }, metin: { tr: "Model “commits” diye aradı ve notta duran cevabı bulamadı.", en: "The model searched for “commits” and missed an answer that was in the notes." } },
      { baslik: { tr: "Nasıl buldum", en: "How I found it" }, metin: { tr: "Her aramayı kayda alıyordum. Kayıt, çoğul kelimelerin eşleşmediğini gösterdi.", en: "I was logging every search. The log showed that plural words did not match." } },
      { baslik: { tr: "Kararım", en: "My decision" }, metin: { tr: "Çoğul sonuç vermezse tekili de deneniyor. Araç hâlâ salt okunur, notlar hiçbir yere gönderilmiyor.", en: "If a plural finds nothing, the singular is tried too. The tool is still read-only and the notes are not sent anywhere." } }
    ],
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
    adimlar: [
      { baslik: { tr: "Sorun", en: "Problem" }, metin: { tr: "Şehirdeki bir erişim engelini belediyeye bildirmek zahmetli.", en: "Reporting an accessibility barrier to the municipality takes effort." } },
      { baslik: { tr: "Çözüm", en: "Solution" }, metin: { tr: "Fotoğraf ve konum yetiyor. Sorun türü, risk puanı ve dilekçe belediye panelinde listeleniyor.", en: "A photo and a location are enough. The issue type, a risk score and a petition are listed on a municipal dashboard." } },
      { baslik: { tr: "Nasıl yaptık", en: "How we built it" }, metin: { tr: "Hacktoberfest Hackathon'da takım olarak, 6 saatte.", en: "As a team at the Hacktoberfest Hackathon, in 6 hours." } }
    ],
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
    adimlar: [
      { baslik: { tr: "Deney", en: "Experiment" }, metin: { tr: "5 yapay zekâ modeline aynı 4 görevi 4 farklı prompt yöntemiyle yaptırdım: 80 çıktı.", en: "I gave 5 AI models the same 4 tasks with 4 prompting methods each: 80 outputs." } },
      { baslik: { tr: "Şu an", en: "Right now" }, metin: { tr: "Çıktılar hazır, puanlama sürüyor.", en: "The outputs are in, scoring is under way." } }
    ],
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
    adimlar: [
      { baslik: { tr: "Amaç", en: "Goal" }, metin: { tr: "Bir bağlantının oltalama olup olmadığını adresine bakarak anlamak.", en: "To tell whether a link is a phishing link by looking at its address." } },
      { baslik: { tr: "Payım", en: "My part" }, metin: { tr: "Adresten özellik çıkaran bölümü yazdım. Sırada bu özelliklerle karar verecek model var.", en: "I wrote the part that extracts features from the address. The model that will decide from them comes next." } }
    ],
    teknolojiler: ["Python", { tr: "URL analizi", en: "URL analysis" }],
    dene: true
  },
  [ID.webLab]: {
    baslik: { tr: "Web Lab Dersleri", en: "Web Lab Exercises" },
    ders: true,
    pay: { tr: "Haftalık HTML, CSS ve JavaScript alıştırmalarım.", en: "My weekly HTML, CSS and JavaScript exercises." },
    teknolojiler: ["HTML", "CSS", "JavaScript"]
  },
  [ID.pythonKamp]: {
    baslik: { tr: "Python Kampı Notları", en: "Python Bootcamp Notes" },
    ders: true,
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
