# APEX ARCHIVE — Efsanevi Motorsporları Arşivi

Modern, responsive ve modüler bir motorsporları tarihçe & teknik veri web sitesi. Grup B ralli canavarlarından Le Mans 24 Saat efsanelerine, DTM savaşçılarından JDM ikonlarına kadar **20 efsanevi yarış otomobilini** içerir.

## Özellikler (8 Satırlı Ana Sayfa Mimarisi)
1. **1. Satır (Menü + Karosel):** Ortada logo, solda ve sağda 4'er navigasyon butonu. Aynı satırda 8 efsanevi aracı sergileyen, ortasında araç adı + *Explore* butonu ve alt kısımda ok tuşları yerine **8 animasyonlu progress bar** bulunan karosel.
2. **2. Satır (Filtrelenebilir Garaj Izgarası):** Solda 1 ana buton (*Tüm Efsaneler*), sağda 5 kategori butonu; altında kompakt kare araç kartları ve *View All* butonu.
3. **3. Satır (Pist Sahnesi):** Nürburgring/Spa pist arkaplanı, solda pilot portresi, sağda dinamik araç görseli, *Explore* butonu ve altında 6 araçlık hızlı geçiş butonları.
4. **4. Satır (Editoryal Vitrin):** Solda büyük kare (1:1) fotoğraf, sağda başlık, açıklama, teknik özet ve *View* butonu.
5. **5. Satır (İnteraktif 3D Kitap):** Sağ/sol ok tuşlarıyla gerçekçi 3D CSS `rotateY` sayfa çevirme animasyonlu 8 bölümlü motorsporları tarih kitabı. Sol sayfada *Learn More*, ince çizgi ve *View All*; sağ sayfada eşleşen fotoğraf.
6. **6. Satır (Oynatılabilir Pist Filmi):** Üstte boşluk ve ince yatay çizgi altında **2.5:1 geniş ekran oynatılabilir HTML5 sinema oynatıcısı** (canlı telemetri HUD, oynat/duraklat, zaman çubuğu, başa sarma, isteğe bağlı motor ambiyans sesi) + sağda açıklama ve *Learn More*.
7. **7. Satır (Paddock Kulübü):** Ortalanmış logo, davet yazısı, yan yana isim/e-posta giriş alanları ve *Join* butonu.
8. **8. Satır (Footer):** Solda dairesel sosyal medya butonları, sağda alt menü linkleri, en altta `© 2026 APEX ARCHIVE — Tüm haklar alınmıştır.` ve sağda `Designed by Tuna Demir`.

## Klasör Yapısı
```text
├── index.html          # Ana sayfa (8 satırlı yapı)
├── html/               # Alt sayfalar (araclar, detay, tarihce)
├── css/                # Ayrıştırılmış stiller (style.css, book.css, responsive.css)
├── js/                 # Ayrıştırılmış scriptler (data, carousel, book, video-player, main)
├── assets/
│   ├── logo.svg        # Özel vektörel logo
│   └── images/         # Yüksek çözünürlüklü araç ve pist görselleri
├── CHANGELOG.md        # Detaylı sürüm notları (GitHub Releases ile senkron)
└── README.md           # Proje dokümantasyonu
```

## Kullanılan Araçlar (20 Efsane)
- **Kullanıcı Listesi (16 Araç):** Audi Sport Quattro S1 E2, Ford RS200, Lancia 037, Mitsubishi Lancer Evo VI, Subaru Impreza 22B STi, Toyota Celica GT-Four ST205, Toyota AE86, BMW E46 M3 GTR, BMW M3 E30, Mercedes-Benz 190E Evo II, Mercedes-Benz CLK GTR, Toyota GT-One (TS020), Ford Escort RS Cosworth, Ford Sierra RS500 Cosworth, Dodge Viper GTS-R, Mazda 787B.
- **Eklenen Bonus Efsaneler (4 Araç):** Lancia Delta HF Integrale, Nissan Skyline GT-R R32, Porsche 911 GT1-98, McLaren F1 GTR.

> **Not:** İstemde geçen "ford celica gt four st205" → **Toyota Celica GT-Four ST205**, "Toyota gt one s020" → **Toyota GT-One (TS020)** ve "mazda 727b" → **Mazda 787B** olarak gerçek motorsporları adlarıyla işlenmiştir.

## Sürüm Geçmişi
Sürüm takibi web sitesi üzerinden değil, doğrudan **GitHub Releases** üzerinden yapılır:
https://github.com/tunademir0116/apex-archive-motorsport/releases

Özet kayıtlar için [CHANGELOG.md](CHANGELOG.md) dosyasına bakabilirsiniz.

## Tasarım & Geliştirme
**Tuna Demir** · © 2026 APEX ARCHIVE
