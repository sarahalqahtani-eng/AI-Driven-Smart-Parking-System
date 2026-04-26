// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: pages/BookingPage.jsx — صفحة ٢
// ============================================================
// صفحة الحجز وفتح البوابة
//
// الـ Flow:
//   1. المستخدمة تضغط على موقف أخضر → يتحدد (selected)
//   2. تضغط "Confirm Booking" → يُرسل طلب للباك اند → يُحدَّث في Supabase
//   3. تضغط "Unlock Gate" → يُرسل أمر للباك اند → الباك اند يكتب في Supabase
//      → الـ ESP32 يقرأ الأمر → يفتح البوابة
//
// TODO (Frontend):
//   - صمميها كما تبين
//   - بطاقة التأكيد (كارد الحجز + زر Unlock) صمميها كما تبين
//   - الـ toast (رسالة النجاح) يظهر تلقائياً
// ============================================================

import { useEffect, useState } from 'react'
import { supabase }    from '../services/supabase'
import { bookSpot, unlockGate } from '../services/api'
import ParkingSpot     from '../components/ParkingSpot'
import toast           from 'react-hot-toast'

export default function BookingPage() {
  const [spots,    setSpots]    = useState([])
  const [selected, setSelected] = useState(null)
  const [booked,   setBooked]   = useState(false)
  const [loading,  setLoading]  = useState(false)

  useEffect(() => {
    const fetchSpots = async () => {
      const { data } = await supabase.from('parking_spots').select('*').order('id')
      if (data) setSpots(data)
    }
    fetchSpots()

    const channel = supabase
      .channel('booking_changes')
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'parking_spots' },
        () => fetchSpots()
      )
      .subscribe()

    return () => supabase.removeChannel(channel)
  }, [])

  // لما تختار موقف
  const handleSelect = (spot) => {
    setSelected(spot)
    setBooked(false)
  }

  // زر الحجز → يرسل للباك اند
  const handleBook = async () => {
    setLoading(true)
    try {
      await bookSpot(selected.id)
      setBooked(true)
      toast.success(`Spot ${selected.name} booked!`)
    } catch {
      toast.error('Booking failed. Try again.')
    } finally { setLoading(false) }
  }

  // زر Unlock → يرسل أمر فتح البوابة للباك اند
  const handleUnlock = async () => {
    setLoading(true)
    try {
      await unlockGate(selected.id)
      toast.success('Gate is opening!')
    } catch {
      toast.error('Failed to unlock. Try again.')
    } finally { setLoading(false) }
  }

  // ── UI — TODO: صمميه كما تبين ──────────────────────────
  return (
    <div className="max-w-3xl mx-auto p-6">

      {/* TODO: صمميي الهيدر */}
      <h1 className="text-2xl font-bold text-gray-900 mb-1">Book a Spot</h1>
      <p className="text-gray-500 mb-6">Select a green spot to book it</p>

      {/* شبكة المواقف */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {spots.map((spot) => (
          <ParkingSpot
            key={spot.id}
            spot={spot}
            selected={selected?.id === spot.id}
            onClick={handleSelect}
          />
        ))}
      </div>

      {/* TODO: صمميي كارد التأكيد والأزرار */}
      {selected && (
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h2 className="font-semibold text-gray-800 mb-4">Spot {selected.name}</h2>

          {!booked ? (
            <button onClick={handleBook} disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold
                hover:bg-blue-700 disabled:opacity-50 transition-colors">
              {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
          ) : (
            <div className="space-y-3">
              <p className="text-green-600 font-medium">Booking confirmed!</p>
              <button onClick={handleUnlock} disabled={loading}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold
                  hover:bg-green-700 disabled:opacity-50 transition-colors">
                {loading ? 'Opening...' : 'Unlock Gate'}
              </button>
            </div>
          )}
        </div>
      )}

    </div>
  )
}
