import { useCallback, useEffect, useRef, useState } from 'react';
import {
  createBook,
  deleteBook,
  fetchBooks,
  fetchStats,
  updateBook,
} from './services/bookApi.js';
import Navbar from './components/Navbar.jsx';
import StatsGrid from './components/StatsGrid.jsx';
import BookForm from './components/BookForm.jsx';
import BookList from './components/BookList.jsx';
import EditBookModal from './components/EditBookModal.jsx';
import DeleteConfirmModal from './components/DeleteConfirmModal.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const [books, setBooks] = useState([]);
  const [stats, setStats] = useState({
    totalBuku: 0,
    totalStok: 0,
    totalKategori: 0,
    bukuTersedia: 0,
  });
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState('');
  const [isConnected, setIsConnected] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState('Semua');

  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);
  const [toasts, setToasts] = useState([]);

  const formRef = useRef(null);

  const pushToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setListError('');
    try {
      const [booksData, statsData] = await Promise.all([
        fetchBooks({
          search: searchQuery,
          category: categoryFilter,
          status: statusFilter,
        }),
        fetchStats(),
      ]);
      setBooks(booksData);
      setStats(statsData);
      setIsConnected(true);
    } catch (error) {
      const message = error.message || 'Gagal mengambil data dari backend.';
      setListError(message);
      setIsConnected(false);
      pushToast(message, 'error');
    } finally {
      setLoading(false);
    }
  }, [searchQuery, categoryFilter, statusFilter, pushToast]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadCatalog();
    }, searchQuery ? 250 : 0);
    return () => clearTimeout(timer);
  }, [loadCatalog, searchQuery]);

  const handleCreateBook = async (payload) => {
    try {
      const result = await createBook(payload);
      pushToast(
        result.message || `Buku "${result.data?.judul}" berhasil ditambahkan!`,
        'success'
      );
      await loadCatalog();
    } catch (error) {
      pushToast(`Gagal menambah buku: ${error.message}`, 'error');
      throw error;
    }
  };

  const handleUpdateBook = async (id, payload) => {
    try {
      const result = await updateBook(id, payload);
      pushToast(
        result.message || `Buku "${result.data?.judul}" berhasil diperbarui!`,
        'success'
      );
      setEditingBook(null);
      await loadCatalog();
    } catch (error) {
      pushToast(`Gagal memperbarui buku: ${error.message}`, 'error');
      throw error;
    }
  };

  const handleDeleteBook = async (id) => {
    try {
      const result = await deleteBook(id);
      pushToast(
        result.message || `Buku (${id}) berhasil dihapus!`,
        'info'
      );
      setDeletingBook(null);
      await loadCatalog();
    } catch (error) {
      pushToast(`Gagal menghapus buku: ${error.message}`, 'error');
      throw error;
    }
  };

  const handleJumpToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      document.getElementById('add-judul')?.focus();
    }, 200);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar isConnected={isConnected} onJumpToForm={handleJumpToForm} />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <StatsGrid stats={stats} />

        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <BookForm formRef={formRef} onSubmit={handleCreateBook} />
          </div>

          <div className="xl:col-span-8">
            <BookList
              books={books}
              loading={loading}
              error={listError}
              searchQuery={searchQuery}
              categoryFilter={categoryFilter}
              statusFilter={statusFilter}
              onSearchChange={setSearchQuery}
              onCategoryChange={setCategoryFilter}
              onStatusChange={setStatusFilter}
              onRefresh={loadCatalog}
              onEdit={setEditingBook}
              onDelete={setDeletingBook}
            />
          </div>
        </div>
      </main>

      <footer className="mt-10 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} <strong className="text-slate-700">PustakaKu</strong> — Tugas Week 14 (React + Tailwind CSS + Express + Prisma + Neon)
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">React</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">Tailwind CSS</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">Express.js</span>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600">Prisma &amp; Neon</span>
          </div>
        </div>
      </footer>

      <EditBookModal
        book={editingBook}
        onClose={() => setEditingBook(null)}
        onSave={handleUpdateBook}
      />

      <DeleteConfirmModal
        book={deletingBook}
        onClose={() => setDeletingBook(null)}
        onConfirm={handleDeleteBook}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
