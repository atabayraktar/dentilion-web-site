# Dentilion

Çanakkale'deki Dentilion Ağız ve Diş Sağlığı Polikliniği'nin web sitesi. Eski WordPress sitesini baştan tasarlayıp yeniden yazdım.

**Canlı:** https://canakkaledis.net

## Nasıl yaptım

1. **Layout:** Önce sitenin tasarım iskeletini çıkardım.
2. **Pipeline:** Layout'u ve tasarım detaylarını kendi Claude Code pipeline'ıma verdim. Planlama, geliştirme, QA ve tasarım eleştirisi ayrı ajanlarda dönüyor.
3. **Taste:** Geçmiş işlerimden çıkan zevk profili ve kurallar tasarıma yön verdi.
4. **Feedback turları:** Çıkanı masaüstü, tablet ve mobilde inceleyip tur tur düzelttim.

İçerik (hizmetler, blog, SSS) eski siteden taşındı, arayüz sıfırdan yazıldı.

## Eskisine göre ne değişti

- Yeni renk paleti, tipografi ve animasyonlu hero
- Açık / koyu tema
- TR, EN, DE dil desteği
- Randevu penceresi, mobilde sabit iletişim butonları, "şu an açık" rozeti
- Gerçek hasta fotoğraflarıyla sürüklemeli önce/sonra galerisi
- SEO: sitemap, yapılandırılmış veri, `llms.txt`, eski adreslerden 301 yönlendirmeleri

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Dil | TypeScript |
| Stil | Tailwind CSS 4 |
| Hosting | Firebase Hosting (statik export) |
| Araçlar | Claude Code + kendi ajan pipeline'ım |

## Çalıştırma

```bash
npm install
npm run dev              # http://localhost:3000
npm run build:firebase   # statik çıktı: out/
npm run deploy:firebase
```

İçerik `content/`, bileşenler `components/`, sayfalar `app/[locale]/` altında.
