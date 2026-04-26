import { useState } from "react";

const bugunTarihi = () => new Date().toISOString().split("T")[0];

export default function PersonelEkrani() {
  const [form, setForm] = useState({
    adSoyad: "",
    izinTuru: "",
    baslangicTarihi: "",
    bitisTarihi: "",
    aciklama: "",
  });
  const [hata, setHata] = useState("");
  const [basari, setBasari] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setHata("");
    setBasari("");
  };

  const handleSubmit = async () => {
    // Frontend validasyon
    if (!form.adSoyad.trim()) return setHata("Lütfen adınızı ve soyadınızı girin.");
    if (!form.izinTuru) return setHata("Lütfen izin türü seçiniz.");
    if (!form.baslangicTarihi) return setHata("Lütfen başlangıç tarihi seçiniz.");
    if (!form.bitisTarihi) return setHata("Lütfen bitiş tarihi seçiniz.");
    if (new Date(form.baslangicTarihi) > new Date(form.bitisTarihi)) {
      return setHata("Başlangıç tarihi bitiş tarihinden sonra olamaz.");
    }

    setYukleniyor(true);
    try {
      const res = await fetch("/izin-talep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setHata(data.hata || "Bir hata oluştu.");
      } else {
        setBasari("İzin talebiniz başarıyla iletildi! Yöneticiniz onaylayacaktır.");
        setForm({ adSoyad: "", izinTuru: "", baslangicTarihi: "", bitisTarihi: "", aciklama: "" });
      }
    } catch {
      setHata("Sunucuya bağlanılamadı. Backend çalışıyor mu?");
    } finally {
      setYukleniyor(false);
    }
  };

  const gunFarki = () => {
    if (!form.baslangicTarihi || !form.bitisTarihi) return null;
    const fark = Math.ceil(
      (new Date(form.bitisTarihi) - new Date(form.baslangicTarihi)) / (1000 * 60 * 60 * 24)
    ) + 1;
    return fark > 0 ? fark : null;
  };

  return (
    <div className="max-w-xl mx-auto">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-800">İzin Talebi Oluştur</h2>
        <p className="text-sm text-slate-500 mt-1">Formu doldurun, yöneticiniz talebinizi inceleyecektir.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">

        {/* Ad Soyad */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Ad Soyad <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="adSoyad"
            value={form.adSoyad}
            onChange={handleChange}
            placeholder="Örn: Ahmet Yılmaz"
            className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </div>

        {/* İzin Türü */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            İzin Türü <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {["Yıllık İzin", "Sağlık İzni", "Mazeret"].map((tur) => (
              <button
                key={tur}
                onClick={() => { setForm({ ...form, izinTuru: tur }); setHata(""); }}
                className={`py-2.5 rounded-lg text-sm font-medium border transition-all ${
                  form.izinTuru === tur
                    ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                    : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                }`}
              >
                {tur === "Yıllık İzin" ? "🏖️" : tur === "Sağlık İzni" ? "🏥" : "📋"} {tur}
              </button>
            ))}
          </div>
        </div>

        {/* Tarihler */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Başlangıç <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="baslangicTarihi"
              value={form.baslangicTarihi}
              min={bugunTarihi()}
              onChange={handleChange}
              className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">
              Bitiş <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="bitisTarihi"
              value={form.bitisTarihi}
              min={form.baslangicTarihi || bugunTarihi()}
              onChange={handleChange}
              className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Gün hesabı */}
        {gunFarki() && (
          <div className="bg-blue-50 border border-blue-100 rounded-lg px-4 py-2.5 text-sm text-blue-700 font-medium">
            📅 Toplam <strong>{gunFarki()} gün</strong> izin talep ediyorsunuz.
          </div>
        )}

        {/* Açıklama */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1.5">
            Açıklama <span className="text-slate-400 font-normal">(opsiyonel)</span>
          </label>
          <textarea
            name="aciklama"
            value={form.aciklama}
            onChange={handleChange}
            rows={3}
            placeholder="Ek bilgi veya açıklama..."
            className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
          />
        </div>

        {/* Hata / Başarı */}
        {hata && (
          <div className="flex items-start gap-2.5 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            <span className="text-red-500 mt-0.5">⚠️</span>
            <p className="text-sm text-red-600">{hata}</p>
          </div>
        )}
        {basari && (
          <div className="flex items-start gap-2.5 bg-green-50 border border-green-200 rounded-lg px-4 py-3">
            <span className="text-green-500 mt-0.5">✅</span>
            <p className="text-sm text-green-700">{basari}</p>
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={yukleniyor}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg text-sm transition-colors shadow-sm"
        >
          {yukleniyor ? "Gönderiliyor..." : "Talep Gönder"}
        </button>
      </div>
    </div>
  );
}
