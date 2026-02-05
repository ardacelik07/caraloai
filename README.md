# Caralo AI - Landing Page

Modern ve profesyonel landing page tasarımı.

## 🚀 Hızlı Başlangıç

### Yerel Görüntüleme

Dosyayı tarayıcıda açmak için:

```bash
# Windows
start index.html

# Mac
open index.html

# Linux
xdg-open index.html
```

Veya VS Code Live Server extension kullanabilirsiniz.

### Python ile Basit Sunucu

```bash
cd landing-page
python -m http.server 3000
```

Sonra tarayıcıda `http://localhost:3000` adresine gidin.

## 📁 Dosya Yapısı

```
landing-page/
├── index.html      # Ana HTML dosyası
├── styles.css      # Tüm stiller
├── script.js       # JavaScript animasyonlar
└── README.md       # Bu dosya
```

## ✨ Özellikler

- 🎨 Modern dark theme tasarım
- 📱 Tam responsive (mobil uyumlu)
- 🎬 Smooth scroll ve animasyonlar
- 💳 Fiyatlandırma kartları
- 📞 Telefon mockup animasyonu
- 📊 Dashboard preview
- 📝 İletişim formu

## 🎨 Tasarım Detayları

### Renkler
- Primary: `#6366f1` (Indigo)
- Background: `#0a0a0f` (Koyu)
- Accent: `#f59e0b` (Amber)

### Font
- Outfit (Google Fonts)

## 🔧 Özelleştirme

### Logo Değiştirme
`index.html` dosyasında `.logo` sınıfını bulun.

### Fiyatları Güncelleme
`index.html` dosyasında `.pricing-card` bölümlerini düzenleyin.

### Renkleri Değiştirme
`styles.css` dosyasındaki `:root` değişkenlerini düzenleyin.

## 📬 Demo Talepleri Nereye Gider?

Demo formu (isim, e-posta, tarih, saat) `script.js` içindeki **`window.DEMO_SUBMIT_CONFIG`** ile yönetilir.

### 1) E-posta (Formspree) – önerilen
- [formspree.io](https://formspree.io) adresinden ücretsiz form oluştur.
- Form ID’yi kopyala (örn. `xeqwqkab`).
- `script.js` içinde `DEMO_SUBMIT_CONFIG` bulun; `formspreeId: 'BURAYA_YAPIŞTIR'` yapın.
- Her demo talebi belirttiğin e-posta adresine düşer.

### 2) Kendi API’niz
- `method: 'api'` yapın, `apiUrl: 'https://your-api.com/api/demo'` gibi kendi endpoint’inizi yazın.
- Backend’iniz `POST` ile JSON alır: `name`, `email`, `date`, `time`, `language`.

### 3) Sadece konsol (geliştirme)
- `method: 'none'` yapın; veri sadece tarayıcı konsoluna yazılır.

## 📧 İletişim

Demo talebi için formu doldurun veya doğrudan iletişime geçin.
