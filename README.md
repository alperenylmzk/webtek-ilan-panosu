# Web Teknolojileri — Staj ve İş İlanı Panosu

- **Geliştirici:** Alperen Yılmaz
- **Canlı Site (GitHub Pages):** https://alperenylmzk.github.io/webtek-ilan-panosu/

## Adımlar

- **Adım 0:** `webtek-ilan-panosu` adlı herkese açık GitHub deposu oluşturuldu, ilk `index.html` yüklenerek GitHub Pages yayını açıldı.
- **Adım 1:** Sayfa iskeleti anlamsal HTML5 etiketleriyle (`header`, `nav`, `main`, `section`, `footer`) kuruldu.
- **Adım 2:** Doğrulama kurallarına (`required`, `type`, `pattern`, `title`) sahip başvuru formu ve `form.js` ile sayfa yenilenmeden mesaj gösterme davranışı eklendi.
- **Adım 3:** `stil.css` dosyası oluşturularak öğrenci numaramdan gelen `--ton: 6` değeri üzerinden HSL renk teması tanımlandı.
- **Adım 4:** CSS Grid (`repeat(auto-fit, minmax(280px, 1fr))`) ile mobil ve masaüstü ekranlara duyarlı ilan ızgarası yapıldı.
- **Adım 5:** `ilanlar.json` dosyasına 9 ve 10 numaralı iki yeni ilan eklenip `app.js` içindeki `fetch` ve `json()` boşlukları tamamlanarak ilanlar dinamik olarak listelendi.
- **Adım 6:** Alana göre süzme (`#alan`) ve pozisyon/firma adına göre büyük-küçük harf duyarsız arama (`#arama`) eklendi.
- **Adım 7:** Kartlara ekle/çıkar düğmeleri (`.basvur`), olay delegasyonu, `#liste-sayisi` sayacı ve `localStorage` (`basvuracaklarim`) kalıcılığı eklendi.
- **Adım 8:** Veri çekme işlemi `veri.js` dosyasına taşınarak ES modülleri (`export`/`import` ve `type="module"`) yapısına geçildi.

## Yapay Zekâ Kullanımı

Adımların uygulanması, hata ayıklama (syntax ve Console/Network kontrolleri), CSS düzenlemeleri ve adım mantıklarının anlaşılması süreçlerinde rehberlik amaçlı yapay zekâdan yararlanıldı. Tüm adımlar yerelde Live Server ve DevTools üzerinden test edilerek doğrulandı.