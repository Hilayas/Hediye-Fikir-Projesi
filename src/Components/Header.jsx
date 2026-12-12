export default function Header({ gifts }) {
  const totalCount = gifts.length;
  const ideaCount = gifts.filter((g) => g.status === "Fikir").length;
  const preparingCount = gifts.filter((g) => g.status === "Hazırlanıyor").length;
  const boughtCount = gifts.filter((g) => g.status === "Alındı").length;

  const totalBudget = gifts.reduce(
    (sum, item) => sum + (Number(item.budget) || 0),
    0
  );

  return (
    <header className="rounded-2xl border border-rose-200/70 bg-white/90 p-6 shadow-sm backdrop-blur">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
            Kişisel Arşiv & Planlayıcı
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Hediye & Fikir Defteri
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Özel günler, sürprizler ve el yapımı fikirler için notlarını tek yerde topla.
          </p>
        </div>

        <div className="rounded-xl bg-slate-900 px-4 py-3 text-white">
          <div className="text-xs text-slate-300">Toplam Tahmini Bütçe</div>
          <div className="text-xl font-bold">
            {totalBudget.toLocaleString("tr-TR")} ₺
          </div>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="text-xs text-slate-500">Toplam Kayıt</div>
          <div className="mt-1 text-lg font-bold text-slate-900">{totalCount}</div>
        </div>
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3">
          <div className="text-xs text-amber-700">Fikir</div>
          <div className="mt-1 text-lg font-bold text-amber-900">{ideaCount}</div>
        </div>
        <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-3">
          <div className="text-xs text-sky-700">Hazırlanıyor</div>
          <div className="mt-1 text-lg font-bold text-sky-900">{preparingCount}</div>
        </div>
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3">
          <div className="text-xs text-emerald-700">Alındı</div>
          <div className="mt-1 text-lg font-bold text-emerald-900">{boughtCount}</div>
        </div>
      </div>
    </header>
  );
}
