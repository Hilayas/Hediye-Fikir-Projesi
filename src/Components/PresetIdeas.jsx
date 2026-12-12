import { useState } from "react";
import { GIFT_CATEGORIES, PRESET_GIFT_IDEAS } from "../Interfaces/giftModel";

function CategoryArtwork({ category }) {
  switch (category) {
    case "El Yapımı":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" fill="none">
          <rect width="64" height="64" rx="16" fill="#FFE4E6" />
          <path d="M24 44L20 28L32 34L44 28L40 44H24Z" fill="#FB7185" />
          <circle cx="23" cy="22" r="5" fill="#F43F5E" />
          <circle cx="32" cy="19" r="5" fill="#FDA4AF" />
          <circle cx="41" cy="22" r="5" fill="#E11D48" />
        </svg>
      );
    case "Doğum Günü":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" fill="none">
          <rect width="64" height="64" rx="16" fill="#FEF3C7" />
          <rect x="17" y="31" width="30" height="15" rx="4" fill="#F59E0B" />
          <rect x="21" y="24" width="22" height="8" rx="3" fill="#FBBF24" />
          <path d="M32 15V24" stroke="#EA580C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="13" r="2.5" fill="#EF4444" />
        </svg>
      );
    case "Özel Gün":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" fill="none">
          <rect width="64" height="64" rx="16" fill="#FCE7F3" />
          <path
            d="M32 45C32 45 18 35.8 18 26.5C18 22.4 21.2 19 25.2 19C28 19 30.5 20.5 32 22.8C33.5 20.5 36 19 38.8 19C42.8 19 46 22.4 46 26.5C46 35.8 32 45 32 45Z"
            fill="#EC4899"
          />
        </svg>
      );
    case "Sürpriz":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" fill="none">
          <rect width="64" height="64" rx="16" fill="#E0F2FE" />
          <rect x="18" y="28" width="28" height="18" rx="3" fill="#0EA5E9" />
          <rect x="16" y="23" width="32" height="6" rx="2" fill="#38BDF8" />
          <path d="M32 23V46" stroke="#FFFFFF" strokeWidth="3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" fill="none">
          <rect width="64" height="64" rx="16" fill="#ECFDF5" />
          <circle cx="32" cy="32" r="12" fill="#10B981" />
          <path
            d="M32 25V39M25 32H39"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export default function PresetIdeas({ onAddPreset }) {
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [addedId, setAddedId] = useState(null);

  const visiblePresets =
    selectedCategory === "Tümü"
      ? PRESET_GIFT_IDEAS
      : PRESET_GIFT_IDEAS.filter((item) => item.category === selectedCategory);

  function handleClickAdd(preset) {
    onAddPreset({
      ...preset,
      id: Date.now() + Math.floor(Math.random() * 1000)
    });
    setAddedId(preset.id);
    setTimeout(() => {
      setAddedId((prev) => (prev === preset.id ? null : prev));
    }, 1400);
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Hazır Hediye Fikirleri & Kategoriler
          </h2>
          <p className="text-xs text-slate-500">
            Tek tıkla defterine ekleyebilir, alttaki kartlardan kişi adını veya tarihi düzenleyebilirsin.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("Tümü")}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              selectedCategory === "Tümü"
                ? "bg-rose-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            Tümü
          </button>
          {GIFT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                selectedCategory === cat
                  ? "bg-rose-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visiblePresets.map((preset) => {
          const isJustAdded = addedId === preset.id;
          return (
            <div
              key={preset.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition hover:border-rose-200"
            >
              <div className="flex items-center gap-3">
                <CategoryArtwork category={preset.category} />
                <div>
                  <span className="text-[11px] font-semibold text-rose-600">
                    {preset.category} • {preset.budget.toLocaleString("tr-TR")} ₺
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{preset.title}</h3>
                  <p className="line-clamp-1 text-xs text-slate-500">{preset.note}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleClickAdd(preset)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold text-white transition ${
                  isJustAdded
                    ? "bg-emerald-600"
                    : "bg-slate-900 hover:bg-rose-600"
                }`}
              >
                {isJustAdded ? "Eklendi!" : "+ Ekle"}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}