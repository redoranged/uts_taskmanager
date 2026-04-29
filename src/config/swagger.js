const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: '📋 Task Manager API',
      version: '1.0.0',
      description: `
## Backend Task Manager — UTS Pemrograman Web 2

API ini dibangun menggunakan **Express.js** dan **PostgreSQL** untuk mengelola daftar tugas (tasks).

### Fitur Utama:
- ✅ CRUD lengkap untuk Tasks
- ✅ Validasi input (400 Bad Request)
- ✅ Error handling ID tidak ditemukan (404 Not Found)
- ✅ Middleware logging setiap request
- ✅ Koneksi PostgreSQL dengan package \`pg\`

---

### 👤 Identitas Mahasiswa
| | |
|---|---|
| **Nama** | Daniel Dwi Fortuna |
| **NIM** | 23552011007 |
| **Kelas** | TIF RM 23B |
| **Dosen** | Muhammad Reksa Ariansyah S.Kom M.Kom |
| **Instansi** | Universitas Teknologi Bandung |
      `,
      contact: {
        name: 'Daniel Dwi Fortuna',
        email: '',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development Server',
      },
    ],
    tags: [
      {
        name: 'Tasks',
        description: 'Endpoint untuk manajemen tugas',
      },
    ],
    components: {
      schemas: {
        Task: {
          type: 'object',
          properties: {
            id: {
              type: 'integer',
              example: 1,
              description: 'ID unik tugas (auto increment)',
            },
            title: {
              type: 'string',
              example: 'Belajar Express.js',
              description: 'Judul tugas',
            },
            description: {
              type: 'string',
              example: 'Mempelajari routing dan middleware',
              description: 'Deskripsi detail tugas',
              nullable: true,
            },
            is_completed: {
              type: 'boolean',
              example: false,
              description: 'Status penyelesaian tugas',
            },
            created_at: {
              type: 'string',
              format: 'date-time',
              example: '2026-01-01T08:00:00.000Z',
              description: 'Waktu tugas dibuat',
            },
          },
        },
        TaskInput: {
          type: 'object',
          required: ['title'],
          properties: {
            title: {
              type: 'string',
              example: 'Belajar Express.js',
              description: 'Judul tugas (wajib diisi, tidak boleh kosong)',
            },
            description: {
              type: 'string',
              example: 'Mempelajari routing dan middleware',
              description: 'Deskripsi tugas (opsional)',
            },
          },
        },
        TaskUpdate: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              example: 'Belajar Express.js (Update)',
              description: 'Judul tugas',
            },
            description: {
              type: 'string',
              example: 'Deskripsi diperbarui',
              description: 'Deskripsi tugas',
            },
            is_completed: {
              type: 'boolean',
              example: true,
              description: 'Status penyelesaian tugas',
            },
          },
        },
        Error400: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Field title tidak boleh kosong atau hanya berisi spasi.',
            },
          },
        },
        Error404: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Task dengan ID 99 tidak ditemukan.',
            },
          },
        },
        Error500: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Terjadi kesalahan pada server.',
            },
          },
        },
        SuccessDelete: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Task dengan ID 1 berhasil dihapus.',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'], // Swagger baca komentar dari file routes
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;