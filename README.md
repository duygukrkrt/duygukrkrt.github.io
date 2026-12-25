# Duygu Karakurt · Portfolyo

Projelerimi, yeteneklerimi ve eğitimimi anlatan kişisel sitem. Türkçe ve İngilizce.

**Canlı site:** https://duygukrkrt.github.io · [English](https://duygukrkrt.github.io/en/)

## Nasıl çalışır?

- Sayfalar React bileşenleriyle yazılır, derleme sırasında HTML'e çevrilir. Tarayıcıya JavaScript gönderilmez.
- Proje listesi elle tutulmaz. `scripts/repolari-cek.mjs` herkese açık repolarımı GitHub API'den çeker.
- Site her gün ve `main` dalına giren her değişiklikte GitHub Actions ile yeniden yayınlanır.
- GitHub cevap vermezse yayındaki son liste kullanılır, hiçbir proje silinmez.

React, TypeScript, Vite, Tailwind CSS v4 ve GitHub Pages kullanır.

## Çalıştırma

Node.js 22 gerekir.

```
npm ci
npm run dev      # geliştirme sunucusu
npm run veri     # repo listesini GitHub'dan yenile
npm run build    # dist/ klasörüne derle
npm test         # derlenmiş siteyi ve repo listesini denetle
```

## İçeriği güncelleme

| Ne? | Nerede? |
|-----|---------|
| Proje metinleri, durum, öne çıkarma sırası | `src/data/projects.ts` |
| Sayfa yazıları, yetenekler, yolculuk | `src/data/metinler.ts` |
| İletişim bilgileri | `src/data/site.ts` |
| Ekran görüntüleri | `public/projeler/` |
| Fotoğraf | `public/foto.jpg` (dosya eklenince girişte kendiliğinden görünür) |

Yeni açılan repo siteye GitHub'daki açıklamasıyla eklenir. Ayrıntılı metin yazmak için `projects.ts` dosyasına reponun GitHub numarasıyla bir kayıt ekle. Reponun konularına (topics) `ders-notu` eklenirse proje "Ders notları ve öğrenme" grubunda görünür. Çatallanan (fork) ve gizli repolar gösterilmez.
