import { BookCopy, CheckCircle2, Layers, Package } from 'lucide-react';

export default function StatsGrid({ stats }) {
  const cards = [
    {
      label: 'Total Judul Buku',
      value: stats.totalBuku ?? 0,
      icon: BookCopy,
      iconWrap: 'bg-indigo-50 text-indigo-600',
    },
    {
      label: 'Total Eksemplar Stok',
      value: stats.totalStok ?? 0,
      icon: Package,
      iconWrap: 'bg-emerald-50 text-emerald-600',
    },
    {
      label: 'Kategori Berbeda',
      value: stats.totalKategori ?? 0,
      icon: Layers,
      iconWrap: 'bg-amber-50 text-amber-600',
    },
    {
      label: 'Buku Siap Pinjam',
      value: stats.bukuTersedia ?? 0,
      icon: CheckCircle2,
      iconWrap: 'bg-sky-50 text-sky-600',
    },
  ];

  return (
    <section aria-label="Ringkasan statistik perpustakaan" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-slate-300 sm:gap-4 sm:p-5"
          >
            <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl sm:h-11 sm:w-11 ${card.iconWrap}`}>
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium leading-snug text-slate-500 sm:text-xs">{card.label}</p>
              <p className="mt-0.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                {card.value}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
