# 🏢 Pratech — Personel İzin Yönetim Sistemi

Personellerin izin talebinde bulunabildiği ve yöneticilerin bu talepleri onaylayıp/reddedebildiği fullstack bir web uygulaması.

---

## 📁 Klasör Yapısı

```
izin-app/
├── backend/          # Node.js + Express REST API
│   ├── server.js
│   ├── db.json       # Otomatik oluşur
│   └── package.json
└── frontend/         # React + Vite + Tailwind CSS
    ├── src/
    │   ├── App.jsx
    │   ├── index.css
    │   ├── main.jsx
    │   └── components/
    │       ├── PersonelEkrani.jsx   # İzin talep formu
    │       └── YoneticiEkrani.jsx   # Onay/Red paneli
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Çalıştırma

### 1. Backend

```bash
cd backend
npm install
npm run dev      # ya da: node server.js
# → http://localhost:3001
```

### 2. Frontend (yeni terminal)

```bash
cd frontend
npm install
npm run dev
# → http://localhost:5173
```

---

## 🔌 API Endpoints

| Method | Endpoint           | Açıklama                                     |
|--------|--------------------|----------------------------------------------|
| POST   | `/izin-talep`      | Yeni izin talebi oluşturur                   |
| GET    | `/izinler`         | Tüm izin taleplerini listeler                |
| PUT    | `/izin-durum/:id`  | Talebin durumunu günceller (Onaylandı/Reddedildi) |

### POST /izin-talep — Örnek body
```json
{
  "adSoyad": "Ahmet Yılmaz",
  "izinTuru": "Yıllık İzin",
  "baslangicTarihi": "2025-05-10",
  "bitisTarihi": "2025-05-14",
  "aciklama": "Yaz tatili"
}
```

### PUT /izin-durum/:id — Örnek body
```json
{ "durum": "Onaylandı" }
```

---

## ✅ Özellikler

- **Personel Ekranı:** Ad soyad, izin türü (Yıllık/Sağlık/Mazeret), tarih seçimi, açıklama
- **Validasyon:** Başlangıç tarihi bitiş tarihinden sonra olamaz (hem frontend hem backend)
- **Yönetici Ekranı:** Tüm talepleri tablo görünümünde listeler, Onayla/Reddet butonları
- **Anlık Güncelleme:** Buton tıklandığında sayfa yenilenmeden durum güncellenir
- **Filtreleme:** Beklemede / Onaylandı / Reddedildi / Tümü filtresi
- **Veri Kalıcılığı:** Veriler `backend/db.json` dosyasında saklanır
