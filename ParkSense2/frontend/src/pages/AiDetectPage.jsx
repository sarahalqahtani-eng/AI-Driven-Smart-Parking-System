// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: pages/AiDetectPage.jsx — صفحة ٣
// ============================================================
// صفحة كشف الـ AI — ترفع صورة وتعرض النتيجة
//
// الـ Flow:
//   1. المستخدمة ترفع صورة موقف عبر ImageUploader
//   2. تضغط زر "Detect"
//   3. الصورة تروح للباك اند → الباك اند يرسلها لـ Colab
//   4. النتيجة ترجع: { status: 'empty'|'occupied', confidence: 0.94 }
//   5. تعرضين النتيجة للمستخدمة (أخضر = فاضي، أحمر = مشغول)
//
// TODO (Frontend):
//   - صمميي كارد النتيجة كما تبين
//   - confidence يظهر كـ progress bar أو نص
//   - حالة loading تظهر رسالة "Analyzing..."
// ============================================================

import { useState }       from 'react'
import { detectParking }  from '../services/api'
import ImageUploader      from '../components/ImageUploader'
import toast              from 'react-hot-toast'

export default function AiDetectPage() {
  const [file,    setFile]    = useState(null)
  const [result,  setResult]  = useState(null)  // { status, confidence }
  const [loading, setLoading] = useState(false)

  const handleDetect = async () => {
    if (!file) { toast.error('Please upload an image first'); return }
    setLoading(true)
    setResult(null)
    try {
      const formData = new FormData()
      formData.append('image', file)
      const { data } = await detectParking(formData)
      setResult(data) // ← { status: 'empty'|'occupied', confidence: 0.94 }
    } catch {
      toast.error('Detection failed. Is the AI service running in Colab?')
    } finally { setLoading(false) }
  }

  const isEmpty = result?.status === 'empty'

  // ── UI — TODO: صمميه كما تبين ──────────────────────────
  return (
    <div className="max-w-2xl mx-auto p-6">

      {/* TODO: صمميي الهيدر */}
      <h1 className="text-2xl font-bold text-gray-900 mb-1">AI Parking Detection</h1>
      <p className="text-gray-500 mb-6">Upload an image — AI will detect if it's empty or occupied</p>

      {/* منطقة رفع الصورة */}
      <ImageUploader onFileSelect={setFile} />

      {/* TODO: صمميي زر الـ Detect */}
      <button
        onClick={handleDetect}
        disabled={!file || loading}
        className="mt-4 w-full bg-purple-600 text-white py-3 rounded-xl font-semibold
          hover:bg-purple-700 disabled:opacity-40 transition-colors"
      >
        {loading ? 'Analyzing...' : 'Detect'}
      </button>

      {/* حالة التحميل */}
      {loading && (
        <p className="text-center text-gray-400 mt-4 animate-pulse">
          AI is analyzing the image...
        </p>
      )}

      {/* TODO: صمميي كارد النتيجة — أخضر لو فاضي، أحمر لو مشغول */}
      {result && (
        <div className={`mt-6 p-6 rounded-2xl border-2 text-center
          ${isEmpty ? 'border-green-400 bg-green-50' : 'border-red-400 bg-red-50'}`}>

          {/* TODO: غيري الأيقونة أو الشكل */}
          <div className="text-5xl mb-3">{isEmpty ? '🟢' : '🔴'}</div>
          <h2 className="text-xl font-bold text-gray-800 mb-1">
            {isEmpty ? 'Spot is Empty' : 'Spot is Occupied'}
          </h2>
          <p className="text-gray-600 mb-3">
            Confidence: {Math.round(result.confidence * 100)}%
          </p>

          {/* TODO: غيري شكل الـ progress bar */}
          <div className="bg-gray-200 rounded-full h-2 max-w-xs mx-auto">
            <div
              className={`h-2 rounded-full ${isEmpty ? 'bg-green-500' : 'bg-red-500'}`}
              style={{ width: `${Math.round(result.confidence * 100)}%` }}
            />
          </div>

        </div>
      )}

    </div>
  )
}
