import { BOOK_CATEGORIES, BOOK_STATUSES } from '../constants/books.js';

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20';

export default function BookFormFields({ prefix, values, onChange }) {
  const handleFieldChange = (field) => (event) => {
    onChange(field, event.target.value);
  };

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={`${prefix}-judul`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
          Judul Buku <span className="text-rose-500">*</span>
        </label>
        <input
          id={`${prefix}-judul`}
          type="text"
          value={values.judul}
          onChange={handleFieldChange('judul')}
          placeholder="Contoh: Pemrograman Web Modern"
          className={INPUT_CLASS}
          required
        />
      </div>

      <div>
        <label htmlFor={`${prefix}-penulis`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
          Penulis / Pengarang <span className="text-rose-500">*</span>
        </label>
        <input
          id={`${prefix}-penulis`}
          type="text"
          value={values.penulis}
          onChange={handleFieldChange('penulis')}
          placeholder="Contoh: Rifqy Aqila"
          className={INPUT_CLASS}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${prefix}-kategori`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
            Kategori <span className="text-rose-500">*</span>
          </label>
          <select
            id={`${prefix}-kategori`}
            value={values.kategori}
            onChange={handleFieldChange('kategori')}
            className={INPUT_CLASS}
            required
          >
            <option value="" disabled>
              Pilih Kategori
            </option>
            {BOOK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${prefix}-tahun`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
            Tahun Terbit
          </label>
          <input
            id={`${prefix}-tahun`}
            type="number"
            min="1900"
            max="2099"
            value={values.tahun}
            onChange={handleFieldChange('tahun')}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={`${prefix}-stok`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
            Jumlah Stok
          </label>
          <input
            id={`${prefix}-stok`}
            type="number"
            min="0"
            value={values.stok}
            onChange={handleFieldChange('stok')}
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-status`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
            Status Buku
          </label>
          <select
            id={`${prefix}-status`}
            value={values.status}
            onChange={handleFieldChange('status')}
            className={INPUT_CLASS}
          >
            {BOOK_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${prefix}-sinopsis`} className="mb-1.5 block text-xs font-semibold text-slate-700 sm:text-sm">
          Deskripsi / Sinopsis
        </label>
        <textarea
          id={`${prefix}-sinopsis`}
          rows={3}
          value={values.sinopsis}
          onChange={handleFieldChange('sinopsis')}
          placeholder="Tuliskan gambaran singkat isi buku..."
          className={INPUT_CLASS}
        />
      </div>
    </div>
  );
}
