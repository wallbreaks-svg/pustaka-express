export const BOOK_CATEGORIES = [
  'Teknologi',
  'Fiksi',
  'Sains',
  'Pengembangan Diri',
  'Bisnis',
  'Sejarah',
  'Desain',
];

export const BOOK_STATUSES = ['Tersedia', 'Dipinjam', 'Habis'];

export const CATEGORY_BADGE_CLASSES = {
  teknologi: 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  fiksi: 'bg-purple-50 text-purple-700 ring-purple-600/20',
  sains: 'bg-sky-50 text-sky-700 ring-sky-600/20',
  'pengembangan diri': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  bisnis: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  sejarah: 'bg-orange-50 text-orange-700 ring-orange-600/20',
  desain: 'bg-pink-50 text-pink-700 ring-pink-600/20',
};

export const STATUS_BADGE_CLASSES = {
  tersedia: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  dipinjam: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  habis: 'bg-rose-50 text-rose-700 ring-rose-600/20',
};

export function getCategoryBadgeClass(kategori) {
  return (
    CATEGORY_BADGE_CLASSES[(kategori || '').toLowerCase()] ||
    'bg-slate-100 text-slate-700 ring-slate-600/20'
  );
}

export function getStatusBadgeClass(status) {
  return (
    STATUS_BADGE_CLASSES[(status || '').toLowerCase()] ||
    'bg-emerald-50 text-emerald-700 ring-emerald-600/20'
  );
}

export function createInitialBookForm() {
  return {
    judul: '',
    penulis: '',
    kategori: '',
    tahun: String(new Date().getFullYear()),
    stok: '5',
    status: 'Tersedia',
    sinopsis: '',
  };
}
