// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: Entry point — لا تعدلين هذا الملف
// ============================================================
// هذا الملف يشغّل React ويربطه بالـ HTML
// ما تحتاجين تكتبين فيه شي — اتركيه كما هو
// ============================================================

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
