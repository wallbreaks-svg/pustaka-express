import {
  AlertTriangle,
  BookX,
  Loader2,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  BOOK_CATEGORIES,
  BOOK_STATUSES,
  getCategoryBadgeClass,
  getStatusBadgeClass,
} from '../constants/books.js';

export default function BookList({
  books,
  loading,
  error,
  searchQuery,
  categoryFilter,
  statusFilter,
  onSearchChange,
  onCategoryChange,
  onStatusChange,
  onRefresh,
  onEdit,
  onDelete,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Toolbar */}
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h2 className="text-base font-bold text-slate-900 sm:text-lg">
              Koleksi Buku Perpustakaan
            </h2>
            <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
              {loading ? 'Memuat...' : `${books.length} Buku`}
            </span>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Muat Ulang</span>
          </button>
        </div>

        {/* Filter & Search Controls */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="relative sm:col-span-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="search-books"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari judul, penulis, atau ID..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50/50 py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Filter kategori"
              value={categoryFilter}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Semua">Semua Kategori</option>
              {BOOK_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              aria-label="Filter status"
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="Semua">Semua Status</option>
              {BOOK_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div
          role="alert"
          className="m-5 flex flex-col items-start justify-between gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <p className="text-sm font-bold">Gagal Memuat Data Buku</p>
              <p className="mt-0.5 text-xs text-rose-700">{error}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-rose-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Coba Lagi</span>
          </button>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-500">
          <Loader2 className="h-7 w-7 animate-spin text-indigo-600" />
          <p className="text-sm font-medium">Mengambil data buku dari Express &amp; Neon PostgreSQL...</p>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && books.length === 0 && (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <BookX className="h-6 w-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 sm:text-base">
            Tidak Ada Buku Ditemukan
          </h3>
          <p className="mt-1 max-w-sm text-xs text-slate-500 sm:text-sm">
            Belum ada koleksi buku yang cocok dengan kata kunci atau filter yang dipilih.
          </p>
        </div>
      )}

      {/* Content: Desktop Table + Mobile Card List */}
      {!loading && books.length > 0 && (
        <>
          {/* Mobile View (Cards) */}
          <div className="divide-y divide-slate-100 md:hidden">
            {books.map((book) => (
              <article key={book.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 font-mono text-xs font-bold text-slate-700">
                    {book.id}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getStatusBadgeClass(
                      book.status
                    )}`}
                  >
                    {book.status}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold leading-snug text-slate-900">
                    {book.judul}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    oleh {book.penulis}
                  </p>
                  {book.sinopsis && (
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {book.sinopsis}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 font-semibold ring-1 ring-inset ${getCategoryBadgeClass(
                      book.kategori
                    )}`}
                  >
                    {book.kategori}
                  </span>
                  <span className="rounded-lg bg-slate-50 px-2 py-0.5 font-medium text-slate-600">
                    Tahun: {book.tahun}
                  </span>
                  <span className="rounded-lg bg-slate-50 px-2 py-0.5 font-semibold text-slate-700">
                    Stok: {book.stok}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onEdit(book)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(book)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Hapus</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Desktop View (Table) */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-3.5 py-3">ID</th>
                  <th className="px-3 py-3">Judul Buku &amp; Penulis</th>
                  <th className="px-3 py-3">Kategori</th>
                  <th className="px-2.5 py-3 text-center">Tahun</th>
                  <th className="px-2.5 py-3 text-center">Stok</th>
                  <th className="px-2.5 py-3 text-center">Status</th>
                  <th className="px-3.5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {books.map((book) => (
                  <tr
                    key={book.id}
                    data-book-id={book.id}
                    className="transition hover:bg-slate-50/80"
                  >
                    <td className="whitespace-nowrap px-3.5 py-3.5 align-top">
                      <span className="inline-flex items-center rounded-lg bg-slate-100 px-2 py-1 font-mono text-xs font-bold text-slate-700">
                        {book.id}
                      </span>
                    </td>
                    <td className="px-3 py-3.5 align-top">
                      <p className="font-bold leading-snug text-slate-900">{book.judul}</p>
                      <p className="mt-0.5 text-xs font-medium text-slate-500">
                        oleh {book.penulis}
                      </p>
                      {book.sinopsis && (
                        <p
                          title={book.sinopsis}
                          className="mt-1 line-clamp-2 text-xs text-slate-500"
                        >
                          {book.sinopsis}
                        </p>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5 align-top">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getCategoryBadgeClass(
                          book.kategori
                        )}`}
                      >
                        {book.kategori}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-3.5 text-center align-top text-xs font-medium text-slate-600">
                      {book.tahun || '-'}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-3.5 text-center align-top font-bold text-slate-800">
                      {book.stok ?? 0}
                    </td>
                    <td className="whitespace-nowrap px-2.5 py-3.5 text-center align-top">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${getStatusBadgeClass(
                          book.status
                        )}`}
                      >
                        {book.status || 'Tersedia'}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3.5 py-3.5 text-right align-top">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEdit(book)}
                          className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700 transition hover:bg-indigo-100"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(book)}
                          className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
