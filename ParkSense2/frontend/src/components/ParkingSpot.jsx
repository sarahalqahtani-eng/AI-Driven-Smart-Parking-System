// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: components/ParkingSpot.jsx — بطاقة الموقف
// ============================================================
// كومبوننت واحد يمثّل موقف واحد — يُستخدم في صفحتين:
//   - AvailabilityPage: عرض فقط (بدون onClick)
//   - BookingPage: قابل للضغط لاختياره
//
// Props:
//   spot     → { id, name, status }  — بيانات الموقف من Supabase
//   onClick  → دالة تُستدعى عند الضغط (اختياري)
//   selected → boolean — هل هو المختار حالياً؟ (اختياري)
//
// TODO (Frontend):
//   - صمميه كما تبين
//   - الأخضر = available، الأحمر = occupied، الأزرق = booked
// ============================================================

export default function ParkingSpot({ spot, onClick, selected }) {
  const isAvailable = spot.status === 'available'

  return (
    <div
      onClick={() => isAvailable && onClick && onClick(spot)}
      className={`border-2 rounded-xl p-5 text-center transition-all select-none
        ${isAvailable
          ? 'border-green-400 bg-green-50 cursor-pointer hover:bg-green-100'
          : 'border-red-300 bg-red-50 opacity-60 cursor-not-allowed'}
        ${selected ? 'ring-4 ring-blue-400 ring-offset-2' : ''}`}
    >
      {/* TODO: غيري الأيقونة أو الشكل كما تبين */}
      <div className="text-3xl mb-2">{isAvailable ? '🟢' : '🔴'}</div>
      <div className="font-bold text-gray-800">{spot.name}</div>
      <div className={`text-sm font-semibold mt-1 ${isAvailable ? 'text-green-600' : 'text-red-500'}`}>
        {spot.status === 'booked' ? 'Booked' : isAvailable ? 'Available' : 'Occupied'}
      </div>
    </div>
  )
}
