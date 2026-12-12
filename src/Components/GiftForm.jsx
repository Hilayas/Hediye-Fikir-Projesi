import { useEffect, useState } from "react";
import { GIFT_CATEGORIES, GIFT_STATUSES } from "../Interfaces/giftModel";

const EMPTY_FORM = {
  recipient: "",
  title: "",
  category: GIFT_CATEGORIES[0],
  budget: "",
  specialDate: "",
  status: GIFT_STATUSES[0],
  note: ""
};

export default function GiftForm({ editingGift, onSaveGift, onCancelEdit }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingGift) {
      setFormData({
        recipient: editingGift.recipient || "",
        title: editingGift.title || "",
        category: editingGift.category || GIFT_CATEGORIES[0],
        budget: editingGift.budget ?? "",
        specialDate: editingGift.specialDate || "",
        status: editingGift.status || GIFT_STATUSES[0],
        note: editingGift.note || ""
      });
      setError("");
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [editingGift]);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formData.recipient.trim() || !formData.title.trim()) {
      setError("Lütfen en azından Kişi ve Fikir/Hediye Başlığı alanlarını doldur.");
      return;
    }

    onSaveGift({
      id: editingGift ? editingGift.id : Date.now(),
      recipient: formData.recipient.trim(),
      title: formData.title.trim(),
      category: formData.category,
      budget: formData.budget === "" ? 0 : Number(formData.budget),
      specialDate: formData.specialDate,
      status: formData.status,
      note: formData.note.trim()
    });

    setError("");
    if (!editingGift) {
      setFormData(EMPTY_FORM);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          {editingGift ? "Fikri Güncelle" : "Yeni Hediye veya Fikir Ekle"}
        </h2>
        {editingGift && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm font-medium text-slate-500 hover:text-slate-800"
          >
            Düzenlemeyi İptal Et
          </button>
        )}
      </div>

      {error && (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Kişi / Alıcı *
          </label>
          <input
            type="text"
            name="recipient"
            value={formData.recipient}
            onChange={handleChange}
            placeholder="Örn: Deniz, Annem, Ekip"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Hediye / Fikir Başlığı *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Örn: Özel buket, kitap, ajanda"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Kategori
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          >
            {GIFT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Tahmini Bütçe (₺)
          </label>
          <input
            type="number"
            name="budget"
            min="0"
            value={formData.budget}
            onChange={handleChange}
            placeholder="0"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Özel Gün / Tarih
          </label>
          <input
            type="date"
            name="specialDate"
            value={formData.specialDate}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-700">
            Durum
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          >
            {GIFT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label className="mb-1 block text-xs font-semibold text-slate-700">
          Notlar / İlham Detayları
        </label>
        <textarea
          name="note"
          rows="2"
          value={formData.note}
          onChange={handleChange}
          placeholder="Renk tonu, teslim tarihi, küçük bir sürpriz notu..."
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
        />
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="submit"
          className="rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
        >
          {editingGift ? "Değişiklikleri Kaydet" : "Deftere Ekle"}
        </button>
      </div>
    </form>
  );
}
