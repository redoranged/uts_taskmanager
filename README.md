# 📋 Task Manager API

Backend REST API untuk manajemen tugas — **UTS Pemrograman Web 2**

---

## 👤 Identitas Mahasiswa

| | |
|---|---|
| **Nama** | Daniel Dwi Fortuna |
| **NIM** | 23552011007 |
| **Kelas** | TIF RM 23B |
| **Dosen** | Muhammad Reksa Ariansyah S.Kom M.Kom |
| **Instansi** | Universitas Teknologi Bandung — Teknik Informatika |

---

## 🗂️ Struktur Project

```
task-manager/
├── src/
│   ├── app.js                  # Entry point — server & middleware setup
│   ├── config/
│   │   ├── db.js               # Koneksi PostgreSQL (pg Pool)
│   │   └── swagger.js          # Konfigurasi Swagger / OpenAPI
│   ├── controllers/
│   │   └── taskController.js   # Business logic semua endpoint
│   ├── middleware/
│   │   └── logger.js           # Custom logging middleware
│   └── routes/
│       └── taskRoutes.js       # Definisi route + Swagger JSDoc
├── docs/
│   └── init.sql                # Script buat tabel (auto dieksekusi Docker)
├── Dockerfile                  # Build image Node.js app
├── docker-compose.yml          # Orchestration app + db
├── .env                        # Env untuk run manual (DB_HOST=localhost)
├── .env.docker                 # Env untuk Docker Compose (DB_HOST=db)
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Cara Menjalankan

Ada **2 cara** menjalankan project ini:

---

### 🐳 Cara 1 — Full Docker (Recommended)

Jalankan semua sekaligus (database + app) hanya dengan 1 perintah:

```bash
docker compose up --build
```

> ✅ PostgreSQL otomatis berjalan  
> ✅ Tabel `tasks` otomatis dibuat via `docs/init.sql`  
> ✅ App Node.js otomatis start setelah DB siap  
> ✅ Hot reload nodemon tetap aktif via volume mount  

Perintah berguna lainnya:
```bash
docker compose up --build -d    # Jalankan di background
docker compose logs -f app      # Lihat log app
docker compose logs -f db       # Lihat log database
docker compose ps               # Cek status semua container
docker compose down             # Stop (data tetap tersimpan)
docker compose down -v          # Stop + hapus semua data
```

---

### 💻 Cara 2 — Manual (tanpa Docker App)

Cocok untuk development lokal biasa.

**1. Install dependencies:**
```bash
npm install
```

**2. Jalankan hanya database via Docker:**
```bash
docker compose up db -d
```

**3. Jalankan server Node.js:**
```bash
npm run dev       # Development (nodemon — auto restart)
npm start         # Production (node)
```

> File `.env` dipakai saat run manual (`DB_HOST=localhost`)  
> File `.env.docker` dipakai saat run via docker compose (`DB_HOST=db`)

---

### 📁 Perbedaan File Environment

| File | DB_HOST | Dipakai Saat |
|---|---|---|
| `.env` | `localhost` | `npm run dev` (manual) |
| `.env.docker` | `db` | `docker compose up` |

---

## 📚 API Documentation

Setelah server berjalan, buka Swagger UI di:

```
http://localhost:3000/api-docs
```

---

## 🔗 Daftar Endpoint

| Method   | Endpoint      | Deskripsi                    |
|----------|---------------|------------------------------|
| `GET`    | `/tasks`      | Ambil semua tugas            |
| `GET`    | `/tasks/:id`  | Ambil satu tugas by ID       |
| `POST`   | `/tasks`      | Tambah tugas baru            |
| `PUT`    | `/tasks/:id`  | Update tugas                 |
| `DELETE` | `/tasks/:id`  | Hapus tugas                  |

---

## ✅ Fitur yang Diimplementasikan

- **Middleware Logging** — Mencetak method HTTP, URL, dan waktu setiap request
- **Validasi Input (400)** — `title` tidak boleh kosong atau hanya spasi
- **Error Handling (404)** — ID tidak ditemukan di database
- **Koneksi PostgreSQL** — Menggunakan package `pg` dengan Pool
- **Nodemon** — Hot reload saat development
- **Swagger UI** — Dokumentasi API interaktif di `/api-docs`
- **Docker Compose** — 1 perintah untuk jalankan semua service