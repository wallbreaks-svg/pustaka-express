import { useEffect, useState } from 'react';
import { AlertCircle, Pencil, Save, X } from 'lucide-react';
import BookFormFields from './BookFormFields.jsx';

export default function EditBookModal({ book, onClose, onSave }) {
  const [values, setValues] = useState({
    judul: '',
    penulis: '',
    kategori: '',
    tahun: '',
    stok: '',
    status: 'Tersedia',
    sinopsis: '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (book) {
      setValues({
        judul: book.judul || '',
        penulis: book.penulis || '',
        kategori: book.kategori || '',
        tahun: String(book.tahun ?? 2024),
        stok: String(book.stok ?? 0),
        status: book.status || 'Tersedia',
        sinopsis: book.sinopsis || '',
      });
      setError('');
    }
  }, [book]);

  if (!book) return null;

  const handleChange = (field, value) => {
    setError('');
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!values.judul.trim() || !values.penulis.trim() || !values.kategori) {
      setError('Judul, Penulis, dan Kategori wajib diisi.');
      return;
    }

    setSaving(true);
    try {
      await onSave(book.id, {
        judul: values.judul.trim(),
        penulis: values.penulis.trim(),
        kategori: values.kategori,
        tahun: values.tahun ? parseInt(values.tahun, 10) : book.tahun,
        stok: values.stok !== '' ? parseInt(values.stok, 10) : book.stok,
        status: values.status,
        sinopsis: values.sinopsis.trim(),
      });
    } catch (err) {
      setError(err.message || 'Gagal memperbarui data buku.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget && !saving) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <Pencil className="h-5 w-5" />
            </div>
            <div>
              <h3 id="edit-modal-title" className="text-base font-bold text-slate-900">
                Edit Data Buku
              </h3>
              <p className="text-xs text-slate-500">
                Endpoint: <span className="font-mono font-semibold text-amber-600">PUT /api/books/{book.id}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Tutup modal edit"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs">
              <span className="font-medium text-slate-500">Kode Buku (ID)</span>
              <span className="font-mono font-bold text-slate-800">{book.id}</span>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700 sm:text-sm"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <BookFormFields prefix="edit" values={values} onChange={handleChange} />
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={saving}
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              id="btn-submit-edit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Perubahan'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
