// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/middleware/upload.js — معالجة رفع الصور
// ============================================================
// يعالج الصور المرفوعة من الفرونت اند
// يحفظها في الذاكرة مؤقتاً (مو على القرص) ثم يرسلها لـ AI
//
// يُستخدم فقط في: routes/detect.js
// ============================================================

const multer = require('multer')

const upload = multer({
  storage: multer.memoryStorage(),           // احفظ الصورة في RAM مؤقتاً
  limits: { fileSize: 10 * 1024 * 1024 },    // حد أقصى 10MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true)
    else cb(new Error('Images only'))
  },
})

module.exports = upload
