import { useEffect, useMemo, useState } from "react";
import { loadGiftsFromStorage, saveGiftsToStorage } from "../Interfaces/giftModel";
import Header from "../Components/Header";
import GiftForm from "../Components/GiftForm";
import FilterBar from "../Components/FilterBar";
import GiftCard from "../Components/GiftCard";
import PresetIdeas from "../Components/PresetIdeas";

export default function HomePage() {
  const [gifts, setGifts] = useState(() => loadGiftsFromStorage());
  const [editingGift, setEditingGift] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("Tümü");
  const [categoryFilter, setCategoryFilter] = useState("Tümü");

  useEffect(() => {
    saveGiftsToStorage(gifts);
  }, [gifts]);

  function handleSaveGift(giftItem) {
    setGifts((prev) => {
      const exists = prev.some((item) => item.id === giftItem.id);
      if (exists) {
        return prev.map((item) => (item.id === giftItem.id ? giftItem : item));
      }
      return [giftItem, ...prev];
    });
    setEditingGift(null);
  }

  function handleDeleteGift(id) {
    setGifts((prev) => prev.filter((item) => item.id !== id));
    if (editingGift && editingGift.id === id) {
      setEditingGift(null);
    }
  }

  function handleQuickStatusChange(id, newStatus) {
    setGifts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  }

  function handleResetFilters() {
    setSearchQuery("");
    setStatusFilter("Tümü");
    setCategoryFilter("Tümü");
  }

  const filteredGifts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return gifts.filter((item) => {
      const matchesQuery =
        !q ||
        item.recipient.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        (item.note && item.note.toLowerCase().includes(q));

      const matchesStatus = statusFilter === "Tümü" || item.status === statusFilter;
      const matchesCategory =
        categoryFilter === "Tümü" || item.category === categoryFilter;

      return matchesQuery && matchesStatus && matchesCategory;
    });
  }, [gifts, searchQuery, statusFilter, categoryFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-amber-50/40 to-slate-100 py-8 px-4">
      <div className="mx-auto max-w-5xl space-y-6">
        <Header gifts={gifts} />

        <GiftForm
          editingGift={editingGift}
          onSaveGift={handleSaveGift}
          onCancelEdit={() => setEditingGift(null)}
        />
        <PresetIdeas onAddPreset={handleSaveGift} /> 
        
        <FilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          onResetFilters={handleResetFilters}
        />

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-800">
              Kayıtlı Fikirler ({filteredGifts.length})
            </h2>
          </div>

          {filteredGifts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 p-10 text-center">
              <p className="text-sm font-medium text-slate-600">
                Filtreye uygun hediye veya fikir bulunamadı.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredGifts.map((gift) => (
                <GiftCard
                  key={gift.id}
                  gift={gift}
                  onEdit={(item) => {
                    setEditingGift(item);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  onDelete={handleDeleteGift}
                  onQuickStatusChange={handleQuickStatusChange}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}