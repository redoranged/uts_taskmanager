-- ============================================
-- Script Inisialisasi Database
-- Task Manager — UTS Pemrograman Web 2
-- ============================================

-- 1. Buat database (jalankan di luar psql atau pgAdmin)
-- CREATE DATABASE task_manager_db;

-- 2. Buat tabel tasks
CREATE TABLE IF NOT EXISTS tasks (
  id           SERIAL PRIMARY KEY,
  title        VARCHAR(255) NOT NULL,
  description  TEXT,
  is_completed BOOLEAN DEFAULT false,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. (Opsional) Data contoh untuk testing
INSERT INTO tasks (title, description) VALUES
  ('Belajar Express.js', 'Mempelajari routing, middleware, dan REST API'),
  ('Setup PostgreSQL', 'Instalasi dan konfigurasi database PostgreSQL'),
  ('Integrasi pg package', 'Menghubungkan Express dengan PostgreSQL menggunakan pg');
