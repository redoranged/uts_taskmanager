const pool = require('../config/db');

// GET /tasks — Ambil semua tugas
const getAllTasks = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY created_at DESC');
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// GET /tasks/:id — Ambil satu tugas berdasarkan ID
const getTaskById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Task dengan ID ${id} tidak ditemukan.` });
    }

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// POST /tasks — Tambah tugas baru
const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;

    // Validasi: title tidak boleh kosong atau hanya spasi
    if (!title || title.trim() === '') {
      return res.status(400).json({
        message: 'Field title tidak boleh kosong atau hanya berisi spasi.',
      });
    }

    const result = await pool.query(
      'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *',
      [title.trim(), description || null]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// PUT /tasks/:id — Update tugas
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, is_completed } = req.body;

    // Cek apakah task ada
    const cek = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (cek.rows.length === 0) {
      return res.status(404).json({ message: `Task dengan ID ${id} tidak ditemukan.` });
    }

    // Gunakan nilai lama jika field tidak dikirim
    const taskLama = cek.rows[0];
    const titleBaru       = title        !== undefined ? title.trim()    : taskLama.title;
    const descBaru        = description  !== undefined ? description     : taskLama.description;
    const completedBaru   = is_completed !== undefined ? is_completed    : taskLama.is_completed;

    const result = await pool.query(
      'UPDATE tasks SET title = $1, description = $2, is_completed = $3 WHERE id = $4 RETURNING *',
      [titleBaru, descBaru, completedBaru, id]
    );

    res.status(200).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

// DELETE /tasks/:id — Hapus tugas
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: `Task dengan ID ${id} tidak ditemukan.` });
    }

    res.status(200).json({ message: `Task dengan ID ${id} berhasil dihapus.` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan pada server.' });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
