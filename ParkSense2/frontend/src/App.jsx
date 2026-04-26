// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: App.jsx — الراوتر الرئيسي
// ============================================================
// هذا الملف يحدد أي صفحة تظهر حسب الرابط:
//   /          → صفحة ١: توفر المواقف
//   /booking   → صفحة ٢: الحجز والفتح
//   /detect    → صفحة ٣: كشف AI
//
// ما تحتاجين تعدلين هنا إلا لو أضفتم صفحة جديدة
// ============================================================

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Navbar            from './components/Navbar'
import AvailabilityPage  from './pages/AvailabilityPage'
import BookingPage       from './pages/BookingPage'
import AiDetectPage      from './pages/AiDetectPage'

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Navbar />
      <Routes>
        <Route path="/"        element={<AvailabilityPage />} />
        <Route path="/booking" element={<BookingPage />}      />
        <Route path="/detect"  element={<AiDetectPage />}     />
      </Routes>
    </BrowserRouter>
  )
}
