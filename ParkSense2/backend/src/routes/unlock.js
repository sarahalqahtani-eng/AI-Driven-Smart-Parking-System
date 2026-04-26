// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/routes/unlock.js
// ============================================================
// POST /api/unlock
// يكتب أمر فتح البوابة في Supabase
// الـ ESP32 يقرأ هذا الجدول كل 3 ثواني ويفتح الـ servo
//
// Request body:
//   { spotId: 3 }
//
// Response:
//   { success: true }
//
// الـ Flow الكامل:
//   Frontend → Backend → Supabase (gate_commands) → ESP32 → Servo يفتح
// ============================================================

const express  = require('express')
const supabase = require('../services/supabase')
const router   = express.Router()

router.post('/', async (req, res) => {
  const { spotId } = req.body
  if (!spotId) return res.status(400).json({ error: 'spotId is required' })

  // اكتب أمر الفتح في جدول gate_commands
  // الـ ESP32 يقرأ منه ويحذفه بعد التنفيذ
  const { error } = await supabase
    .from('gate_commands')
    .insert({ spot_id: spotId, command: 'open' })

  if (error) return res.status(500).json({ error: error.message })
  res.json({ success: true })
})

module.exports = router
