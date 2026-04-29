/**
 * Middleware Logging Kustom
 * Mencetak metode HTTP, URL, dan waktu ke console
 * setiap kali ada request masuk.
 */
const logger = (req, res, next) => {
  const waktu = new Date().toISOString();
  console.log(`[${waktu}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
