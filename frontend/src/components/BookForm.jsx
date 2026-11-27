import { useState } from 'react';
import { AlertCircle, BookPlus, RotateCcw } from 'lucide-react';
import { createInitialBookForm } from '../constants/books.js';
import BookFormFields from './BookFormFields.jsx';

export default function BookForm({ formRef, onSubmit }) {
  const [values, setValues] = useState(createInitialBookForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const handleChange = (field, value) => {
    setFormError('');
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setFormError('');
    setValues(createInitialBookForm());
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');

    if (!values.judul.trim() || !values.penulis.trim() || !values.kategori) {
      setFormError('Judul, Penulis, dan Kategori wajib diisi.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        judul: values.judul.trim(),
        penulis: values.penulis.trim(),
        kategori: values.kategori,
        tahun: values.tahun ? parseInt(values.tahun, 10) : new Date().getFullYear(),
        stok: values.stok !== '' ? parseInt(values.stok, 10) : 1,
        status: values.status,
        sinopsis: values.sinopsis.trim(),
      });
      setValues(createInitialBookForm());
    } catch (error) {
      setFormError(error.message || 'Gagal menambahkan buku.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <aside ref={formRef} id="form-tambah-buku" className="xl:sticky xl:top-24">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <BookPlus className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">Tambah Buku Baru</h2>
            <p className="text-xs text-slate-500">
              Endpoint: <span className="font-mono font-semibold text-indigo-600">POST /api/books</span>
            </p>
          </div>
        </div>

        {formError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700 sm:text-sm"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <BookFormFields prefix="add" values={values} onChange={handleChange} />

          <div className="flex flex-col gap-2.5 pt-1 sm:flex-row xl:flex-col">
            <button
              type="submit"
              disabled={submitting}
              id="btn-submit-add"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <BookPlus className="h-4 w-4" />
              <span>{submitting ? 'Menyimpan ke Neon...' : 'Simpan ke Perpustakaan'}</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:opacity-60"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Form</span>
            </button>
          </div>
        </form>
      </div>
    </aside>
  );
}
