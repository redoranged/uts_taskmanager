/**
 * ================================================
 * TASK MANAGER API
 * UTS Pemrograman Web 2 — Teknik Informatika
 * Universitas Teknologi Bandung
 * ------------------------------------------------
 * Nama  : Daniel Dwi Fortuna
 * NIM   : 23552011007
 * Kelas : TIF RM 23B
 * Dosen : Muhammad Reksa Ariansyah S.Kom M.Kom
 * ================================================
 */

require('dotenv').config();
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// =============================================
// GLOBAL MIDDLEWARE
// =============================================
app.use(express.json());
app.use(logger); // Custom logging middleware

// =============================================
// SWAGGER DOCS
// Akses di: http://localhost:3000/api-docs
// =============================================
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'Task Manager API — Daniel Dwi Fortuna',
  customCss: `
    .swagger-ui .topbar { background-color: #1e293b; }
    .swagger-ui .topbar-wrapper .link { visibility: hidden; }
    .swagger-ui .topbar-wrapper::before {
      content: '📋 Task Manager API · Daniel Dwi Fortuna · 23552011007';
      color: white;
      font-size: 1rem;
      font-weight: bold;
      padding-left: 1rem;
    }
  `,
  swaggerOptions: {
    docExpansion: 'list',
    filter: true,
    showRequestDuration: true,
  },
}));

// =============================================
// ROUTES
// =============================================
app.use('/tasks', taskRoutes);

// Root redirect ke docs
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

// =============================================
// START SERVER
// =============================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('================================');
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
  console.log(`📚 API Docs  : http://localhost:${PORT}/api-docs`);
  console.log('================================');
  console.log('👤 Daniel Dwi Fortuna | 23552011007 | TIF RM 23B');
  console.log('================================');
});