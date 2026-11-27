# 📚 PustakaKu — Manajemen Perpustakaan Digital

Aplikasi fullstack pengelolaan koleksi buku perpustakaan yang melanjutkan proyek Week 10 (**Express.js + Prisma ORM + Neon PostgreSQL**) dengan antarmuka modern berbasis **React** dan **Tailwind CSS** (Tugas Week 14).

Alur data aplikasi:
`React (Fetch API) → Express REST API → Prisma ORM → Neon PostgreSQL`

---

## ✨ Fitur Utama

- **Tampilkan Koleksi Buku (`GET /api/books` & `GET /api/books/stats/summary`)**: Menampilkan ringkasan statistik real-time (total judul, total stok, kategori berbeda, buku siap pinjam) serta daftar koleksi buku dari Neon PostgreSQL.
- **Pencarian & Filter**: Pencarian live berdasarkan judul, penulis, atau ID buku, serta filter kategori dan status.
- **Tambah Buku Baru (`POST /api/books`)**: Form React terkontrol dengan validasi input, indikator loading, dan pembaruan daftar otomatis setelah berhasil disimpan.
- **Ubah Data Buku (`PUT /api/books/:id`)**: Modal edit dengan data terisi otomatis untuk memperbarui informasi buku langsung ke database Neon.
- **Hapus Data Buku (`DELETE /api/books/:id`)**: Tombol hapus dengan dialog konfirmasi agar penghapusan data aman dan langsung menyinkronkan daftar.
- **Penanganan Error**: Menampilkan pesan kesalahan yang jelas (banner + toast notification + tombol *Coba Lagi*) apabila permintaan ke backend gagal.
- **Desain Responsif Tailwind CSS**: Menggunakan tata letak tabel di layar desktop dan kartu ringkas di layar ponsel (`mobile-first`) agar tetap nyaman dibaca.

---

## 📁 Struktur Folder

```text
pustaka-express/
├── backend/
│   ├── prisma/
│   │   ├── migrations/              # Direktori migrasi Prisma
│   │   ├── schema.prisma            # Skema Prisma (Model Book, schema: pustaka)
│   │   └── seed.js                  # Seeder data awal ke Neon PostgreSQL
│   ├── src/
│   │   ├── config/
│   │   │   └── prisma.js            # Konfigurasi Prisma Client & Neon Adapter
│   │   ├── controllers/
│   │   │   └── bookController.js    # Controller CRUD Express (GET, POST, PUT, DELETE)
│   │   ├── generated/
│   │   │   └── prisma/              # Generated Prisma Client
│   │   ├── routes/
│   │   │   └── bookRoutes.js        # Routing endpoint /api/books
│   │   └── server.js                # Entry point server Express
│   ├── .env                         # Kredensial Neon lokal (tidak di-commit)
│   ├── .env.example                 # Contoh variabel lingkungan backend
│   ├── package.json
│   ├── prisma.config.ts
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── BookForm.jsx         # Form tambah buku (POST)
│   │   │   ├── BookFormFields.jsx   # Komponen field form reusable
│   │   │   ├── BookList.jsx         # Daftar buku responsif (tabel desktop & kartu mobile)
│   │   │   ├── DeleteConfirmModal.jsx
│   │   │   ├── EditBookModal.jsx    # Modal ubah data buku (PUT)
│   │   │   ├── Navbar.jsx
│   │   │   ├── StatsGrid.jsx
│   │   │   └── Toast.jsx
│   │   ├── constants/
│   │   │   └── books.js
│   │   ├── services/
│   │   │   └── bookApi.js           # Klien Fetch API ke endpoint Express
│   │   ├── App.jsx
│   │   ├── index.css                # Konfigurasi Tailwind CSS v4
│   │   └── main.jsx
│   ├── .env.example                 # Contoh konfigurasi URL API opsional
│   ├── index.html
│   ├── package.json
│   └── vite.config.js               # Proxy /api ke backend Express
├── screenshots/                     # Tangkapan layar aplikasi React + Tailwind
├── .gitignore
├── package.json                     # Script bantu di root proyek
└── README.md
```

---

## ⚙️ Konfigurasi Variabel Lingkungan

1. Salin file contoh `backend/.env.example` menjadi `backend/.env`:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Isi `DATABASE_URL` dan `DIRECT_URL` pada `backend/.env` menggunakan connection string Neon PostgreSQL milik Anda (jangan pernah meng-commit file `.env` asli ke GitHub).
3. *(Opsional)* Untuk frontend, Vite sudah mengarahkan permintaan `/api` ke `http://127.0.0.1:3000` melalui proxy di `frontend/vite.config.js`. Jika ingin menentukan URL backend terpisah, salin `frontend/.env.example` menjadi `frontend/.env`.

---

## 🚀 Langkah Menjalankan Aplikasi

### 1. Instal Dependensi
Dari root proyek:
```bash
npm run install:all
```
Atau secara terpisah:
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Siapkan Prisma & Database Neon (Jika Baru Clone)
```bash
cd backend
npm run prisma:generate
npm run prisma:push
npm run prisma:seed
```

### 3. Jalankan Backend (Express + Prisma + Neon)
Buka terminal pertama:
```bash
cd backend
npm run dev
```
Server API berjalan di `http://localhost:3000` (endpoint utama: `http://localhost:3000/api/books`).

### 4. Jalankan Frontend (React + Vite + Tailwind CSS)
Buka terminal kedua:
```bash
cd frontend
npm run dev
```
Lalu buka browser ke `http://127.0.0.1:5173`.

> Alternatif dari folder root, Anda juga bisa menjalankan `npm run dev:backend` pada terminal pertama dan `npm run dev:frontend` pada terminal kedua.

### 5. Build Produksi Frontend *(Opsional)*
```bash
npm run build:frontend
```
Jika `frontend/dist` tersedia, server Express pada `backend/src/server.js` otomatis dapat menyajikan hasil build tersebut.

---

## 📡 Endpoint REST API (Backend Week 10)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/books` | Mengambil seluruh data buku (mendukung query `search`, `category`, `status`) |
| `GET` | `/api/books/:id` | Mengambil detail buku berdasarkan ID |
| `GET` | `/api/books/stats/summary` | Mengambil ringkasan statistik buku |
| `POST` | `/api/books` | Menambahkan buku baru ke Neon PostgreSQL |
| `PUT` | `/api/books/:id` | Mengubah data buku berdasarkan ID |
| `DELETE` | `/api/books/:id` | Menghapus data buku berdasarkan ID |

---

## 📸 Tangkapan Layar Aplikasi

### 1. Halaman Utama — Daftar Data & Statistik (Desktop)
![Halaman Utama Desktop](screenshots/1_halaman_utama.png)

### 2. Form Tambah Buku Baru (`POST /api/books`)
![Form Tambah Buku](screenshots/2_form_tambah_data.png)

### 3. Modal Edit Data Buku (`PUT /api/books/:id`)
![Modal Edit Buku](screenshots/3_modal_edit_data.png)

### 4. Hasil Perubahan Data Setelah Halaman Dimuat Ulang
![Hasil Perubahan Data](screenshots/4_hasil_perubahan_data.png)

### 5. Tampilan Responsif Layar Ponsel (Mobile)
![Tampilan Mobile](screenshots/5_tampilan_mobile.png)
