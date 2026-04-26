// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: services/supabase.js — اتصال Supabase
// ============================================================
// هذا الملف يعمل اتصال واحد مع Supabase
// باقي الصفحات تستورد منه { supabase } وتستخدمه مباشرة
//
// TODO: حطي القيم الصحيحة في ملف .env
//   VITE_SUPABASE_URL  → Project URL من Supabase
//   VITE_SUPABASE_ANON_KEY → anon/public key من Supabase
// ============================================================

import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(url, key)
