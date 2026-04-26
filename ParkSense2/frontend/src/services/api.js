// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: services/api.js — طلبات الباك اند
// ============================================================
// كل طلب للباك اند (Node.js) يمر من هنا
// الصفحات تستورد الدوال وتستخدمها مباشرة
//
// الدوال المتاحة:
//   bookSpot(spotId)     → POST /api/book    — حجز موقف
//   unlockGate(spotId)   → POST /api/unlock  — فتح البوابة
//   detectParking(form)  → POST /api/detect  — إرسال صورة للـ AI
//
// TODO: تأكدي إن VITE_API_BASE_URL في .env يشير للباك اند
// ============================================================

import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
})

export const bookSpot      = (spotId)   => api.post('/api/book',   { spotId })
export const unlockGate    = (spotId)   => api.post('/api/unlock', { spotId })
export const detectParking = (formData) => api.post('/api/detect', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
})
