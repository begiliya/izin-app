const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;
const DB_FILE = path.join(__dirname, "db.json");

app.use(cors());
app.use(express.json());

// --- DB helpers ---
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ izinler: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}

function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// --- POST /izin-talep ---
app.post("/izin-talep", (req, res) => {
  const { adSoyad, izinTuru, baslangicTarihi, bitisTarihi, aciklama } = req.body;

  if (!adSoyad || !izinTuru || !baslangicTarihi || !bitisTarihi) {
    return res.status(400).json({
      hata: "Zorunlu alanlar eksik: Ad Soyad, İzin Türü, Başlangıç ve Bitiş Tarihi girilmelidir.",
    });
  }

  if (new Date(baslangicTarihi) > new Date(bitisTarihi)) {
    return res.status(400).json({
      hata: "Başlangıç tarihi bitiş tarihinden sonra olamaz.",
    });
  }

  const db = readDB();
  const yeniIzin = {
    id: Date.now().toString(),
    adSoyad,
    izinTuru,
    baslangicTarihi,
    bitisTarihi,
    aciklama: aciklama || "",
    durum: "Beklemede",
    olusturmaTarihi: new Date().toISOString(),
  };

  db.izinler.push(yeniIzin);
  writeDB(db);

  res.status(201).json({ mesaj: "İzin talebi oluşturuldu.", izin: yeniIzin });
});

// --- GET /izinler ---
app.get("/izinler", (req, res) => {
  const db = readDB();
  const siraliIzinler = [...db.izinler].sort(
    (a, b) => new Date(b.olusturmaTarihi) - new Date(a.olusturmaTarihi)
  );
  res.json(siraliIzinler);
});

// --- PUT /izin-durum/:id ---
app.put("/izin-durum/:id", (req, res) => {
  const { id } = req.params;
  const { durum } = req.body;

  if (!["Onaylandı", "Reddedildi"].includes(durum)) {
    return res.status(400).json({ hata: "Geçersiz durum. 'Onaylandı' veya 'Reddedildi' olmalıdır." });
  }

  const db = readDB();
  const izin = db.izinler.find((i) => i.id === id);

  if (!izin) {
    return res.status(404).json({ hata: "İzin talebi bulunamadı." });
  }

  izin.durum = durum;
  writeDB(db);

  res.json({ mesaj: `Talep ${durum}.`, izin });
});

app.listen(PORT, () => {
  console.log(`✅ Backend çalışıyor: http://localhost:${PORT}`);
});
