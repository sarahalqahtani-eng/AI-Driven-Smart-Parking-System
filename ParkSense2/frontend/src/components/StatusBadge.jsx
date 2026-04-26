// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: components/StatusBadge.jsx — شارة الحالة
// ============================================================
// شارة صغيرة تظهر Available / Occupied / Booked
// تُستخدم داخل ParkingSpot أو أي مكان ثاني
//
// Props:
//   status → 'available' | 'occupied' | 'booked'
//
// TODO (Frontend):
//   - غيري الألوان أو الشكل حسب تصميمك
// ============================================================

export default function StatusBadge({ status }) {
  const styles = {
    available: 'bg-green-100 text-green-700',
    occupied:  'bg-red-100   text-red-600',
    booked:    'bg-blue-100  text-blue-700',
  }
  const dots = {
    available: 'bg-green-500',
    occupied:  'bg-red-500',
    booked:    'bg-blue-500',
  }

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${styles[status]}`}>
      <span className={`w-2 h-2 rounded-full ${dots[status]}`} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}
