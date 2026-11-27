import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';
import bookRoutes from './routes/bookRoutes.js';
import prisma from './config/prisma.js';
import { seedBooks } from '../prisma/seed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_DIST = path.resolve(__dirname, '../../frontend/dist');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging sederhana untuk setiap request
app.use((req, res, next) => {
  const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
  console.log(`[${now}] ${req.method} ${req.url}`);
  next();
});

// Routing API CRUD Buku
app.use('/api/books', bookRoutes);

// Fallback untuk route API yang tidak ditemukan
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint API tidak ditemukan'
  });
});

// Sajikan frontend React hasil build (jika tersedia), atau info endpoint API
if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST));
  app.use((req, res) => {
    res.sendFile(path.join(FRONTEND_DIST, 'index.html'));
  });
} else {
  app.get('/', (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Backend API PustakaKu aktif. Gunakan frontend React atau akses /api/books.'
    });
  });
}

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Terjadi kesalahan internal pada server!',
    error: err.message
  });
});

// Inisialisasi Database Neon & Jalankan Server
async function startServer() {
  try {
    const count = await prisma.book.count();
    console.log(`📡 Terhubung ke Neon PostgreSQL (Database schema: pustaka)`);
    console.log(`📚 Data buku saat ini di database: ${count} entitas`);

    if (count === 0) {
      await seedBooks();
    }
  } catch (err) {
    console.warn(`⚠️ Catatan koneksi Neon PostgreSQL: ${err.message}`);
  }

  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`  🚀 Backend PustakaKu berjalan di http://localhost:${PORT}`);
    console.log(`  🐘 Database: Neon PostgreSQL via Prisma ORM`);
    console.log(`  📚 API Endpoint: http://localhost:${PORT}/api/books`);
    console.log(`====================================================`);
  });
}

startServer();
