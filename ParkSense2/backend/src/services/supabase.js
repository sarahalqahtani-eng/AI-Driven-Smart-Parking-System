// ============================================================
// 📌 TEAM: Backend
// 📌 FILE: src/services/supabase.js — Supabase Admin Client
// ============================================================
// يعمل اتصال بـ Supabase باستخدام SERVICE ROLE KEY
// (صلاحيات كاملة للقراءة والكتابة — مو anon key)
//
// الـ Routes تستورد منه: const supabase = require('../services/supabase')
//
// TODO: حطي القيم في ملف .env
//   SUPABASE_URL         → Project URL
//   SUPABASE_SERVICE_KEY → service_role key (مو anon)
// ============================================================

const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
)

module.exports = supabase
