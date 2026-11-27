import { useState } from 'react';
import { AlertCircle, Trash2, X } from 'lucide-react';

export default function DeleteConfirmModal({ book, onClose, onConfirm }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  if (!book) return null;

  const handleConfirm = async () => {
    setError('');
    setDeleting(true);
    try {
      await onConfirm(book.id);
    } catch (err) {
      setError(err.message || 'Gagal menghapus buku.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget && !deleting) onClose();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-rose-100 bg-rose-50/60 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
              <Trash2 className="h-5 w-5" />
            </div>
            <div>
              <h3 id="delete-modal-title" className="text-base font-bold text-slate-900">
                Konfirmasi Hapus Buku
              </h3>
              <p className="text-xs text-slate-500">
                Endpoint: <span className="font-mono font-semibold text-rose-600">DELETE /api/books/{book.id}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            aria-label="Tutup modal hapus"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-4 p-6">
          <p className="text-sm text-slate-600">
            Apakah Anda yakin ingin menghapus buku berikut dari database Neon PostgreSQL?
          </p>

          <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <span className="inline-flex shrink-0 items-center rounded-lg bg-slate-200/80 px-2 py-1 font-mono text-xs font-bold text-slate-700">
              {book.id}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">{book.judul}</p>
              <p className="text-xs text-slate-500">oleh {book.penulis}</p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-xs text-rose-700"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <p className="text-xs font-medium text-rose-600">
            Data yang sudah dihapus tidak dapat dipulihkan kembali.
          </p>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={deleting}
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:opacity-60"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={deleting}
            id="btn-confirm-delete"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-60"
          >
            <Trash2 className="h-4 w-4" />
            <span>{deleting ? 'Menghapus...' : 'Ya, Hapus Buku'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
