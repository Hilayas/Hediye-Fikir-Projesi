import { GIFT_CATEGORIES, GIFT_STATUSES } from "../Interfaces/giftModel";

export default function FilterBar({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusChange,
  categoryFilter,
  onCategoryChange,
  onResetFilters
}) {
  const hasActiveFilter =
    searchQuery.trim() !== "" || statusFilter !== "Tümü" || categoryFilter !== "Tümü";

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <div className="md:col-span-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Kişi, fikir başlığı veya nota göre ara..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          />
        </div>

        <div>
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          >
            <option value="Tümü">Tüm Durumlar</option>
            {GIFT_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div>
          <select
            value={categoryFilter}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-rose-400 focus:outline-none"
          >
            <option value="Tümü">Tüm Kategoriler</option>
            {GIFT_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilter && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            onClick={onResetFilters}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700"
          >
            Filtreleri Temizle
          </button>
        </div>
      )}
    </div>
  );
}