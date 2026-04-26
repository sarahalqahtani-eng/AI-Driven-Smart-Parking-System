// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: components/Navbar.jsx — شريط التنقل
// ============================================================
// يظهر في كل الصفحات الثلاث (مضاف في App.jsx)
//
// TODO (Frontend):
//   - صمميه كما تبين: لون الخلفية، الخط، اللوغو
//   - الرابط النشط يتلوّن تلقائياً بـ pathname
//   - أضيفي اسم المشروع أو لوغو على اليسار
// ============================================================

import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/',        label: 'Availability' },
  { to: '/booking', label: 'Book & Unlock' },
  { to: '/detect',  label: 'AI Detect' },
]

export default function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex items-center justify-between">

      {/* TODO: غيري الاسم أو ضيفي لوغو */}
      <span className="font-bold text-xl">ParkSense</span>

      <div className="flex gap-6">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`text-sm font-medium transition-colors ${
              pathname === l.to
                ? 'text-blue-400'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>

    </nav>
  )
}
