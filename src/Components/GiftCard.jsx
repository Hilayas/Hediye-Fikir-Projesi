import { GIFT_STATUSES } from "../Interfaces/giftModel";

const STATUS_STYLES = {
  Fikir: "bg-amber-100 text-amber-800 border-amber-200",
  "Hazırlanıyor": "bg-sky-100 text-sky-800 border-sky-200",
  "Alındı": "bg-emerald-100 text-emerald-800 border-emerald-200"
};

export default function GiftCard({ gift, onEdit, onDelete, onQuickStatusChange }) {
  const badgeClass =
    STATUS_STYLES[gift.status] || "bg-slate-100 text-slate-800 border-slate-200";

  return (
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wide text-rose-600">
              {gift.recipient}
            </span>
            <h3 className="mt-0.5 text-lg font-bold text-slate-900">{gift.title}</h3>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
          >
            {gift.status}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium">
            {gift.category}
          </span>
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium">
            {(Number(gift.budget) || 0).toLocaleString("tr-TR")} ₺
          </span>
          {gift.specialDate && (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-medium">
              {gift.specialDate}
            </span>
          )}
        </div>

        {gift.note && (
          <p className="mt-3 rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
            {gift.note}
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <select
          aria-label="Durum değiştir"
          value={gift.status}
          onChange={(e) => onQuickStatusChange(gift.id, e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-rose-400 focus:outline-none"
        >
          {GIFT_STATUSES.map((st) => (
            <option key={st} value={st}>
              Durum: {st}
            </option>
          ))}
        </select>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(gift)}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Düzenle
          </button>
          <button
            type="button"
            onClick={() => onDelete(gift.id)}
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 transition hover:bg-red-100"
          >
            Sil
          </button>
        </div>
      </div>
    </article>
  );
}