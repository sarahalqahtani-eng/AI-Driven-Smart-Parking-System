// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/routes/detect.js
// ============================================================
// POST /api/detect
// يستقبل صورة من الفرونت اند → يرسلها لـ AI (Colab) → يرجع النتيجة
//
// Request:
//   multipart/form-data — field name: 'image'
//
// Response:
//   { status: 'empty' | 'occupied', confidence: 0.94 }
//
// TODO (Backend):
//   - تأكدي إن AI_SERVICE_URL في .env هو رابط ngrok الصحيح من Colab
//   - لو Colab مو شغّال → يرجع خطأ 502
// ============================================================

const express  = require('express')
const axios    = require('axios')
const FormData = require('form-data')
const upload   = require('../middleware/upload')
const router   = express.Router()

router.post('/', upload.single('image'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No image uploaded' })

  const AI_URL = process.env.AI_SERVICE_URL
  if (!AI_URL) return res.status(500).json({ error: 'AI_SERVICE_URL not set in .env' })

  try {
    // أرسل الصورة لـ Python FastAPI (Google Colab)
    const form = new FormData()
    form.append('image', req.file.buffer, {
      filename:    req.file.originalname,
      contentType: req.file.mimetype,
    })

    const { data } = await axios.post(`${AI_URL}/detect`, form, {
      headers: form.getHeaders(),
    })

    // data = { status: 'empty'|'occupied', confidence: 0.94 }
    res.json(data)

  } catch {
    res.status(502).json({ error: 'AI service unavailable — is Colab running?' })
  }
})

module.exports = router
