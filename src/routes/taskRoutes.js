const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Ambil semua tugas
 *     tags: [Tasks]
 *     description: Mengembalikan daftar semua tugas yang tersimpan di database, diurutkan dari yang terbaru.
 *     responses:
 *       200:
 *         description: Berhasil mengambil semua tugas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Task'
 *             example:
 *               - id: 1
 *                 title: "Belajar Express.js"
 *                 description: "Mempelajari routing dan middleware"
 *                 is_completed: false
 *                 created_at: "2026-01-01T08:00:00.000Z"
 *               - id: 2
 *                 title: "Setup PostgreSQL"
 *                 description: null
 *                 is_completed: true
 *                 created_at: "2026-01-01T07:00:00.000Z"
 *       500:
 *         description: Kesalahan server
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error500'
 */
router.get('/', getAllTasks);

/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     summary: Ambil satu tugas berdasarkan ID
 *     tags: [Tasks]
 *     description: Mengembalikan detail satu tugas berdasarkan ID yang diberikan.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID tugas yang ingin diambil
 *         example: 1
 *     responses:
 *       200:
 *         description: Berhasil mengambil tugas
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       404:
 *         description: Tugas dengan ID tersebut tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error404'
 *       500:
 *         description: Kesalahan server
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error500'
 */
router.get('/:id', getTaskById);

/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Tambah tugas baru
 *     tags: [Tasks]
 *     description: |
 *       Menambahkan tugas baru ke dalam database.
 *
 *       **Aturan Validasi:**
 *       - Field `title` **wajib diisi** dan **tidak boleh hanya berisi spasi**
 *       - Field `description` bersifat opsional
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskInput'
 *           examples:
 *             valid:
 *               summary: Request valid
 *               value:
 *                 title: "Belajar Express.js"
 *                 description: "Mempelajari routing dan middleware"
 *             titleOnly:
 *               summary: Hanya title (description opsional)
 *               value:
 *                 title: "Belajar PostgreSQL"
 *             invalid:
 *               summary: Request tidak valid (title kosong)
 *               value:
 *                 title: "   "
 *                 description: "Ini tidak akan tersimpan"
 *     responses:
 *       201:
 *         description: Tugas berhasil dibuat
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       400:
 *         description: Validasi gagal — title kosong atau hanya spasi
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error400'
 *       500:
 *         description: Kesalahan server
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error500'
 */
router.post('/', createTask);

/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Update tugas berdasarkan ID
 *     tags: [Tasks]
 *     description: |
 *       Memperbarui data tugas yang sudah ada.
 *       Field yang tidak dikirim akan tetap menggunakan nilai lama.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID tugas yang ingin diupdate
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TaskUpdate'
 *           examples:
 *             updateAll:
 *               summary: Update semua field
 *               value:
 *                 title: "Belajar Express.js (Selesai)"
 *                 description: "Sudah selesai dipelajari"
 *                 is_completed: true
 *             markDone:
 *               summary: Tandai sebagai selesai saja
 *               value:
 *                 is_completed: true
 *     responses:
 *       200:
 *         description: Tugas berhasil diupdate
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Task'
 *       404:
 *         description: Tugas dengan ID tersebut tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error404'
 *       500:
 *         description: Kesalahan server
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error500'
 */
router.put('/:id', updateTask);

/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     summary: Hapus tugas berdasarkan ID
 *     tags: [Tasks]
 *     description: Menghapus tugas secara permanen dari database berdasarkan ID.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID tugas yang ingin dihapus
 *         example: 1
 *     responses:
 *       200:
 *         description: Tugas berhasil dihapus
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SuccessDelete'
 *       404:
 *         description: Tugas dengan ID tersebut tidak ditemukan
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error404'
 *       500:
 *         description: Kesalahan server
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error500'
 */
router.delete('/:id', deleteTask);

module.exports = router;
