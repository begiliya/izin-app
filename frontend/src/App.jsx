import { useState } from "react";
import PersonelEkrani from "./components/PersonelEkrani.jsx";
import YoneticiEkrani from "./components/YoneticiEkrani.jsx";

export default function App() {
  const [aktifSekme, setAktifSekme] = useState("personel");

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-800 leading-none">Pratech</h1>
              <p className="text-xs text-slate-400 mt-0.5">İzin Yönetim Sistemi</p>
            </div>
          </div>

          {/* Tab switcher */}
          <div className="flex items-center bg-slate-100 rounded-lg p-1 gap-1">
            <button
              onClick={() => setAktifSekme("personel")}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                aktifSekme === "personel"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              👤 Personel
            </button>
            <button
              onClick={() => setAktifSekme("yonetici")}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                aktifSekme === "yonetici"
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              🏢 Yönetici
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-5xl mx-auto px-6 py-8">
        {aktifSekme === "personel" ? <PersonelEkrani /> : <YoneticiEkrani />}
      </main>
    </div>
  );
}
