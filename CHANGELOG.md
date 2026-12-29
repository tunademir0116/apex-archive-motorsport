# CHANGELOG — APEX ARCHIVE

Projenin başlangıçtan itibaren oluşturulan tüm sürümleri ve yapılan değişiklikler aşağıda ve **GitHub Releases** sayfasında (`https://github.com/tunademir0116/apex-archive-motorsport/releases`) maddeler halinde takip edilir.

## [v1.1.0] - 2026-12-29 — Sürüm Takibinin GitHub Releases'e Taşınması
- Web sitesi içindeki sürüm takip sayfası (`html/surumler.html`) kaldırıldı.
- Üst menüdeki ve mobil çekmecedeki `Sürümler` bağlantısı tüm sayfalarda `Pist` (`#track-showcase`) bağlantısıyla değiştirilerek `4 + Logo + 4` menü dengesi korundu.
- Footer bölümündeki `Sürüm Notları` bağlantısı kaldırılıp `Pist` ve doğrudan depo bağlantısıyla (`GitHub`) güncellendi.
- `js/data.js` içindeki `CHANGELOG_VERSIONS` dizisi ve `css/style.css` içindeki kullanılmayan `.version-card` / `.version-tag` stilleri temizlendi.
- Paddock Kulübü (7. satır) davet metni sürüm referansı olmadan güncellendi.
- `README.md` sürüm takibi bağlantısı doğrudan GitHub Releases sayfasına yönlendirildi.

## [v1.0.0] - 2026-12-26 — Alt Sayfalar, 20 Araçlık Tam Veritabanı ve GitHub Yayını
- Alt sayfalar oluşturuldu: `html/araclar.html`, `html/detay.html`, `html/tarihce.html`, `html/surumler.html`.
- 16 kullanıcı talebi + 4 bonus motorsporları efsanesi için tam Türkçe tarihçe ve teknik özellik veritabanı tamamlandı.
- Tüm cihaz boyutları için responsive kırılım noktaları (`css/responsive.css`) doğrulandı.
- Tüm proje sürümleri GitHub hesabında sürüm etiketleri ve Releases kayıtlarıyla yayınlandı.

## [v0.5.0] - 2026-12-26 — 6–8. Satırlar: Pist Filmi, Paddock Kulübü ve Footer
- 6. satırda üst boşluk ve ince yatay çizgi altında **2.5:1 geniş ekran oynatılabilir sinema oynatıcısı** (`js/video-player.js`) ve canlı telemetri HUD eklendi.
- Oynat/duraklat, başa sarma, zaman çubuğu ve isteğe bağlı Web Audio motor ambiyans sesi desteği geliştirildi.
- 7. satırda ortalanmış logo, yan yana isim ve e-posta giriş alanları ile doğrulamalı *Join* formu eklendi.
- 8. satırda dairesel sosyal medya ikonları, alt menü bağlantıları, `© 2026 APEX ARCHIVE — Tüm haklar alınmıştır.` ve `Designed by Tuna Demir` imzası tamamlandı.

## [v0.4.0] - 2026-12-26 — 5. Satır: İnteraktif 3D Sayfa Çevirmeli Tarihçe Kitabı
- CSS 3D `rotateY` perspektif animasyonlu açık cilt kitap bileşeni (`css/book.css`, `js/book.js`) eklendi.
- Sol sayfada bölüm başlığı, metin, alt alta *Learn More* / ince yatay çizgi / *View All* butonları düzenlendi.
- Sağ sayfada eşleşen fotoğraf, altyazı ve sayfa numarası gösterimi eklendi.
- Kitap dışında yer alan sağ ve sol ok tuşlarıyla 8 bölüm arasında yumuşak sayfa çevirme animasyonu sağlandı.

## [v0.3.0] - 2026-12-26 — 2–4. Satırlar: Garaj Izgarası, Pist Sahnesi ve Vitrin
- 2. satırda solda 1 ana buton (*Tüm Efsaneler*), sağda 5 kategori butonu, kompakt kare araç kartları ve *View All* butonu kodlandı.
- 3. satırda pist arkaplanı, solda pilot portresi, sağda dinamik araç görseli, *Explore* butonu ve 6 hızlı seçim butonu eklendi.
- 4. satırda solda büyük kare (1:1) editoryal görsel, sağda başlık, tarihçe özeti, teknik veriler ve *View* butonu oluşturuldu.

## [v0.2.0] - 2026-12-26 — 1. Satır: Menü (4+Logo+4) ve 8 Görselli Progress Bar Karosel
- Ortada logo, sağda ve solda 4'er buton içeren sabit üst navigasyon menüsü ve mobil menü çekmecesi eklendi.
- 8 efsanevi aracı (E46 M3 GTR, Viper GTS-R, CLK GTR, Audi Sport Quattro S1 E2, Celica GT-Four ST205, 190E Evo II, Sierra RS500, Mazda 787B) gösteren tam ekran karosel geliştirildi.
- Ok tuşları yerine 8 adet animasyonlu ve tıklanabilir progress bar navigasyonu eklendi.

## [v0.1.0] - 2026-12-26 — Proje İskeleti ve Dosya Mimarisi
- Ayrıştırılmış klasör yapısı oluşturuldu: `index.html`, `html/`, `css/`, `js/`, `assets/`.
- Bootstrap 5 ızgara sistemi ve Google Fonts (Barlow Condensed, Playfair Display, Inter) projeye dahil edildi.
- Özel vektörel marka logosu (`assets/logo.svg`) ve koyu karbon tema değişkenleri tanımlandı.
