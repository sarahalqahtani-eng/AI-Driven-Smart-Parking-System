// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/index.js — نقطة بداية الباك اند
// ============================================================
// يشغّل Express server ويربط كل الـ routes
//
// الـ Routes المتاحة:
//   GET  /api/spots   → يجيب المواقف من Supabase
//   POST /api/book    → يحجز موقف في Supabase
//   POST /api/unlock  → يكتب أمر فتح البوابة في Supabase
//   POST /api/detect  → يرسل صورة لـ AI (Colab) ويرجع النتيجة
//
// لتشغيل الباك اند:
//   npm install
//   node src/index.js   (أو: npm run dev إذا تبين auto-restart)
// ============================================================

require('dotenv').config()
const express = require('express')
const cors    = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// ── Routes ──────────────────────────────────────────────────
app.use('/api/spots',  require('./routes/spots'))
app.use('/api/book',   require('./routes/booking'))
app.use('/api/unlock', require('./routes/unlock'))
app.use('/api/detect', require('./routes/detect'))

// ── Health check ────────────────────────────────────────────
app.get('/', (req, res) => res.json({ message: 'ParkSense backend running ✅' }))

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
