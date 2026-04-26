import { useState, useEffect } from "react";

const DURUM_RENK = {
  Beklemede: "bg-amber-100 text-amber-700 border-amber-200",
  Onaylandı: "bg-green-100 text-green-700 border-green-200",
  Reddedildi: "bg-red-100 text-red-700 border-red-200",
};

const DURUM_ICON = {
  Beklemede: "⏳",
  Onaylandı: "✅",
  Reddedildi: "❌",
};

const IZIN_ICON = {
  "Yıllık İzin": "🏖️",
  "Sağlık İzni": "🏥",
  "Mazeret": "📋",
};

function tarihFormat(tarih) {
  return new Date(tarih).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function gunHesapla(baslangic, bitis) {
  return (
    Math.ceil((new Date(bitis) - new Date(baslangic)) / (1000 * 60 * 60 * 24)) + 1
  );
}

export default function YoneticiEkrani() {
  const [izinler, setIzinler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [islemYapilan, setIslemYapilan] = useState(null);
  const [filtre, setFiltre] = useState("Tümü");

  const verileriGetir = async () => {
    try {
      const res = await fetch("/izinler");
      const data = await res.json();
      setIzinler(data);
    } catch {
      console.error("Veri alınamadı");
    } finally {
      setYukleniyor(false);
    }
  };

  useEffect(() => {
    verileriGetir();
  }, []);

  const durumGuncelle = async (id, durum) => {
    setIslemYapilan(id + durum);
    try {
      const res = await fetch(`/izin-durum/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ durum }),
      });
      if (res.ok) {
        setIzinler((prev) =>
          prev.map((i) => (i.id === id ? { ...i, durum } : i))
        );
      }
    } catch {
      console.error("Güncelleme hatası");
    } finally {
      setIslemYapilan(null);
    }
  };

  const filtrelenmisIzinler = filtre === "Tümü"
    ? izinler
    : izinler.filter((i) => i.durum === filtre);

  const sayilar = {
    Tümü: izinler.length,
    Beklemede: izinler.filter((i) => i.durum === "Beklemede").length,
    Onaylandı: izinler.filter((i) => i.durum === "Onaylandı").length,
    Reddedildi: izinler.filter((i) => i.durum === "Reddedildi").length,
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-800">İzin Talepleri</h2>
          <p className="text-sm text-slate-500 mt-1">Gelen talepleri onaylayın veya reddedin.</p>
        </div>
        <button
          onClick={() => { setYukleniyor(true); verileriGetir(); }}
          className="flex items-center gap-2 text-sm text-slate-500 hover:text-blue-600 border border-slate-200 hover:border-blue-300 rounded-lg px-3 py-2 transition-colors"
        >
          🔄 Yenile
        </button>
      </div>

      {/* Filtre sekmeleri */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {["Tümü", "Beklemede", "Onaylandı", "Reddedildi"].map((f) => (
          <button
            key={f}
            onClick={() => setFiltre(f)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all ${
              filtre === f
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
            }`}
          >
            {f} <span className={`ml-1 text-xs ${filtre === f ? "text-blue-200" : "text-slate-400"}`}>({sayilar[f]})</span>
          </button>
        ))}
      </div>

      {/* İçerik */}
      {yukleniyor ? (
        <div className="flex items-center justify-center py-16 text-slate-400">
          <div className="text-center">
            <div className="text-3xl mb-3">⏳</div>
            <p className="text-sm">Yükleniyor...</p>
          </div>
        </div>
      ) : filtrelenmisIzinler.length === 0 ? (
        <div className="flex items-center justify-center py-16 text-slate-400">
          <div className="text-center">
            <div className="text-3xl mb-3">📭</div>
            <p className="text-sm font-medium">Talep bulunamadı</p>
            <p className="text-xs mt-1">Bu kategoride henüz kayıt yok.</p>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtrelenmisIzinler.map((izin) => (
            <div
              key={izin.id}
              className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  {/* Sol: Bilgiler */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base">{IZIN_ICON[izin.izinTuru] || "📋"}</span>
                      <h3 className="font-bold text-slate-800 truncate">{izin.adSoyad}</h3>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full border ${DURUM_RENK[izin.durum]}`}>
                        {DURUM_ICON[izin.durum]} {izin.durum}
                      </span>
                    </div>

                    <p className="text-sm text-slate-500 mb-2">
                      <strong className="text-slate-700">{izin.izinTuru}</strong>
                      {" · "}
                      {tarihFormat(izin.baslangicTarihi)} – {tarihFormat(izin.bitisTarihi)}
                      {" · "}
                      <span className="text-blue-600 font-medium">
                        {gunHesapla(izin.baslangicTarihi, izin.bitisTarihi)} gün
                      </span>
                    </p>

                    {izin.aciklama && (
                      <p className="text-xs text-slate-400 bg-slate-50 rounded-md px-3 py-2 italic">
                        "{izin.aciklama}"
                      </p>
                    )}

                    <p className="text-xs text-slate-300 mt-2">
                      Talep tarihi: {tarihFormat(izin.olusturmaTarihi)}
                    </p>
                  </div>

                  {/* Sağ: Butonlar */}
                  {izin.durum === "Beklemede" && (
                    <div className="flex flex-col gap-2 shrink-0">
                      <button
                        onClick={() => durumGuncelle(izin.id, "Onaylandı")}
                        disabled={islemYapilan !== null}
                        className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
                      >
                        {islemYapilan === izin.id + "Onaylandı" ? "..." : "✓ Onayla"}
                      </button>
                      <button
                        onClick={() => durumGuncelle(izin.id, "Reddedildi")}
                        disabled={islemYapilan !== null}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:opacity-50 text-white text-sm font-semibold rounded-lg transition-colors shadow-sm"
                      >
                        {islemYapilan === izin.id + "Reddedildi" ? "..." : "✕ Reddet"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
