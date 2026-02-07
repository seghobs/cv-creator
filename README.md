# 🚀 Modern CV Oluşturucu (CV Maker)

**Profesyonel, şık ve anlık önizlemeli CV hazırlama aracı.**

Bu proje, iş başvurularınızda fark yaratmanızı sağlayacak modern ve estetik bir özgeçmiş (CV) oluşturmanıza olanak tanır. Karmaşık editörlerle uğraşmadan, sol taraftaki panelden bilgilerinizi girip sağ tarafta anlık olarak sonucunu görebilirsiniz.

---

## ✨ Özellikler

*   **⚡ Canlı Önizleme (Live Preview):** Yazdığınız her harf, seçtiğiniz her tarih anında CV tasarımına yansır.
*   **🎨 Premium Tasarım:**
    *   **Editör:** Dark Mode, Glassmorphism (Buzlu Cam) efektleri ve Neon detaylar.
    *   **CV Çıktısı:** Kurumsal, modern tipografi, şık zaman çizelgesi (timeline) ve profesyonel başlık alanı.
*   **➕ Dinamik Bölümler:** İş deneyimi, eğitim ve yetenekler için dilediğiniz kadar madde ekleyip çıkarabilirsiniz.
*   **🖼️ Profil Fotoğrafı:** Sürükle-bırak veya dosya seç yöntemiyle fotoğrafınızı kolayca ekleyin.
*   **📄 PDF Çıktısı:** Tek tıkla A4 formatında, vektörel kalitede PDF olarak indirin veya yazdırın.
*   **📱 Responsive Yapı:** Hem masaüstü hem de tablette rahat kullanım.

---

## 🛠️ Kurulum ve Kullanım

Bu proje tamamen tarayıcı tabanlıdır (Client-side). Herhangi bir sunucu kurulumuna veya veritabanına ihtiyaç duymaz.

1.  **Projeyi İndirin:** Bu klasörü bilgisayarınıza kaydedin.
2.  **Başlatın:** Klasör içindeki `index.html` dosyasına çift tıklayarak favori tarayıcınızda (Chrome, Edge, Firefox vb.) açın.
3.  **Bilgileri Girin:** Sol paneldeki formları doldurmaya başlayın.
4.  **Fotoğraf Yükleyin:** "Fotoğraf Yükle" butonuna basarak profil resminizi seçin.
5.  **Yazdırın:** Sağ üstteki **"PDF İndir / Yazdır"** butonuna basın.
    *   *Önemli İpucu:* Yazdırma pencresinde **"Arka Plan Grafikleri" (Background Graphics)** seçeneğini işaretlemeyi unutmayın!

---

## 📁 Proje Yapısı

```
html/
│
├── index.html      # Ana yapı ve HTML iskeleti
├── style.css       # Tüm görsel tasarım, animasyonlar ve baskı (print) stilleri
├── script.js       # Form mantığı, dinamik eleman ekleme/silme ve anlık güncelleme
└── README.md       # Proje dokümantasyonu (Bu dosya)
```

## 🎨 Teknolojiler

*   **HTML5:** Semantik yapı.
*   **CSS3:**
    *   **Flexbox & Grid:** Modern yerleşim düzeni.
    *   **CSS Variables:** Kolay renk yönetimi.
    *   **Animations:** Giriş animasyonları ve hover efektleri.
    *   **Media Queries:** Mobil ve Baskı (@print) uyumluluğu.
*   **JavaScript (Vanilla):** DOM manipülasyonu ve olay dinleyicileri (Library bağımlılığı yok).
*   **FontAwesome:** İkon seti.
*   **Google Fonts:** Montserrat & Open Sans.

---

## ⚙️ Özelleştirme

Renkleri veya fontları değiştirmek isterseniz `style.css` dosyasının en üstündeki `:root` değişkenlerini düzenleyebilirsiniz:

```css
:root {
    /* Editör Teması */
    --editor-bg-start: #0f172a; 
    
    /* CV Teması */
    --cv-primary: #1e293b; /* Ana Renk */
    --cv-accent: #0ea5e9;  /* Vurgu Rengi (Mavi) */
}
```

---

## 📝 Lisans

Bu proje açık kaynaklıdır. İstediğiniz gibi kullanabilir, değiştirebilir ve geliştirebilirsiniz.

**İyi şanslar! 💼**
