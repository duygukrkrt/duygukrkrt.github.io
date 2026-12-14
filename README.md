# Duygu Karakurt · Portfolyo 🌸

Kişisel portfolyo sitem: projelerim, yeteneklerim ve öğrenme yolculuğum tek sayfada. Türkçe ve İngilizce.

🔗 **Canlı site:** https://duygukrkrt.github.io

## Kullanılan teknolojiler

- [React](https://react.dev) + [Vite](https://vite.dev) + TypeScript
- [Tailwind CSS](https://tailwindcss.com) v4
- Animasyonlar için [Motion](https://motion.dev)
- [Lucide](https://lucide.dev) ikonları
- GitHub Actions ile GitHub Pages yayını

## Proje yapısı

```
src/
├── sections/          # Her sayfa bölümü ayrı dosyada
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── projects/      # Proje listesi, kart ve detay penceresi
│   ├── Journey.tsx
│   └── Contact.tsx
├── components/        # Ortak parçalar: menü, imleç efekti, küçük yardımcılar
├── data/              # Sitedeki tüm yazılar ve bilgiler
├── hooks/             # Dil seçimi (useDil)
├── App.tsx
├── index.css          # Renkler ve fontlar
└── main.tsx
public/                # Fotoğraf ve görseller
```

Tüm metinler `src/data/` klasöründe; siteyi güncellemek için bileşenlere dokunmak gerekmez.

## Bilgisayarda çalıştırma

```bash
npm install
npm run dev
```

Ardından http://localhost:5173 adresini aç.

## Yayınlama

`main` dalına yapılan her değişiklik siteyi otomatik olarak derleyip yayınlar (`.github/workflows/deploy.yml`).
