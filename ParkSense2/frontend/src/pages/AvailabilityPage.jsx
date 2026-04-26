// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: pages/AvailabilityPage.jsx — صفحة ١
// ============================================================
// تعرض شبكة المواقف وتتحدث لحظياً من Supabase
// لما الـ ESP32 يغير حالة موقف → الصفحة تتحدث تلقائياً
//
// الـ Flow:
//   1. الصفحة تفتح → تجلب كل المواقف من Supabase
//   2. تشترك في Realtime → أي تغيير يعيد الجلب تلقائياً
//   3. تعرض ParkingSpot لكل موقف (أخضر أو أحمر)
//
// TODO (Frontend):
//   - صمميها كما تبين (layout، عداد المواقف، الألوان)
//   - ما تحتاجين تعدلين الـ Supabase logic — هي شغّالة
// ============================================================

import { useEffect, useState } from 'react'
import { supabase }      from '../services/supabase'
import ParkingSpot       from '../components/ParkingSpot'

export default function AvailabilityPage() {
  const [spots,   setSpots]   = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // ── جلب المواقف من Supabase ──────────────────────────
    const fetchSpots = async () => {
      const { data } = await supabase
        .from('parking_spots')
        .select('*')
        .order('id')
      if (data) setSpots(data)
      setLoading(false)
    }
    fetchSpots()

    // ── Realtime: تحديث تلقائي لما يتغير أي موقف ────────
    // (الـ ESP32 يكتب في Supabase → الصفحة تشوف التغيير فوراً)
    const channel = supabase
      .channel('availability_changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'parking_spots' },
        () => fetchSpots()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  const availableCount = spots.filter((s) => s.status === 'available').length

  // ── UI — TODO: صمميه كما تبين ──────────────────────────
  return (
    <div className="max-w-3xl mx-auto p-6">

      {/* TODO: صمميه Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Parking Availability</h1>
        <p className="text-gray-500 mt-1">
          {availableCount} of {spots.length} spots available — live updates
        </p>
      </div>

      {loading ? (
        <p className="text-gray-400 text-center py-12">Loading...</p>
      ) : (
        // TODO: غيري عدد الأعمدة حسب التصميم (grid-cols-3)
        <div className="grid grid-cols-3 gap-4">
          {spots.map((spot) => (
            <ParkingSpot key={spot.id} spot={spot} />
          ))}
        </div>
      )}

      {/* TODO: أضيفي ليجند أو أي تفاصيل إضافية */}

    </div>
  )
}
