const API_ROOT = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const BOOKS_ENDPOINT = `${API_ROOT}/api/books`;

/**
 * Helper terpusat untuk memanggil Fetch API dan memproses respons JSON.
 * Menangani kegagalan jaringan maupun respons HTTP non-2xx secara konsisten.
 */
async function requestJson(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch (networkError) {
    throw new Error(
      `Tidak dapat terhubung ke server Express (${networkError.message || 'kesalahan jaringan'}). Pastikan backend berjalan.`
    );
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const serverMessage = payload?.message || `HTTP Error ${response.status} (${response.statusText})`;
    throw new Error(serverMessage);
  }

  return payload;
}

export async function fetchBooks({ search = '', category = 'Semua', status = 'Semua' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (category && category !== 'Semua') params.set('category', category);
  if (status && status !== 'Semua') params.set('status', status);

  const query = params.toString() ? `?${params.toString()}` : '';
  const result = await requestJson(`${BOOKS_ENDPOINT}${query}`);
  return result.data || [];
}

export async function fetchStats() {
  const result = await requestJson(`${BOOKS_ENDPOINT}/stats/summary`);
  return (
    result.data || {
      totalBuku: 0,
      totalStok: 0,
      totalKategori: 0,
      bukuTersedia: 0,
    }
  );
}

export async function createBook(bookData) {
  return requestJson(BOOKS_ENDPOINT, {
    method: 'POST',
    body: JSON.stringify(bookData),
  });
}

export async function updateBook(id, bookData) {
  return requestJson(`${BOOKS_ENDPOINT}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(bookData),
  });
}

export async function deleteBook(id) {
  return requestJson(`${BOOKS_ENDPOINT}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
}
