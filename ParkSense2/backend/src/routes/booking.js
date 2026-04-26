// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/routes/booking.js
// ============================================================
// POST /api/book
// يحجز موقف — يغير status إلى 'booked' في Supabase
//
// Request body:
//   { spotId: 3 }
//
// Response (success):
//   { success: true }
//
// Response (fail — الموقف مشغول):
//   { error: 'Spot is not available' }  → HTTP 409
// ============================================================

const express  = require('express')
const supabase = require('../services/supabase')
const router   = express.Router()

router.post('/', async (req, res) => {
  const { spotId } = req.body
  if (!spotId) return res.status(400).json({ error: 'spotId is required' })

  // تأكد إن الموقف لا يزال متاحاً
  const { data: spot } = await supabase
    .from('parking_spots')
    .select('status')
    .eq('id', spotId)
    .single()

  if (!spot || spot.status !== 'available')
    return res.status(409).json({ error: 'Spot is not available' })

  // غيّر الحالة إلى booked
  const { error } = await supabase
    .from('parking_spots')
    .update({ status: 'booked', last_updated: new Date() })
    .eq('id', spotId)

  if (error) return res.status(500).json({ error: error.message })
  res.json({ success: true })
})

module.exports = router
