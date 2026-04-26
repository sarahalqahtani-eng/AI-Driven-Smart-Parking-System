// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/routes/spots.js
// ============================================================
// GET /api/spots
// يرجع قائمة كل المواقف من Supabase
//
// Response:
//   [ { id, name, status, last_updated }, ... ]
//
// ملاحظة: الفرونت اند يقرأ المواقف مباشرة من Supabase Realtime
// هذا الـ endpoint اختياري — يستخدمه لو احتاجه مكان ثاني
// ============================================================

const express  = require('express')
const supabase = require('../services/supabase')
const router   = express.Router()

router.get('/', async (req, res) => {
  const { data, error } = await supabase
    .from('parking_spots')
    .select('*')
    .order('id')

  if (error) return res.status(500).json({ error: error.message })
  res.json(data)
})

module.exports = router
