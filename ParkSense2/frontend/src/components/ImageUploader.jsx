// ============================================================
// 📌 TEAM: Frontend
// 📌 FILE: components/ImageUploader.jsx — رفع الصورة
// ============================================================
// منطقة رفع صورة — تدعم الضغط أو السحب والإفلات
// تُستخدم فقط في صفحة AiDetectPage
//
// Props:
//   onFileSelect → دالة تُستدعى بالـ File object لما تختار المستخدمة صورة
//
// TODO (Frontend):
//   - صمميها كما تبين (شكل المنطقة، النص، الأيقونة)
//   - البريفيو (معاينة الصورة) يظهر تلقائياً بعد الاختيار
// ============================================================

import { useRef, useState } from 'react'

export default function ImageUploader({ onFileSelect }) {
  const inputRef       = useRef()
  const [preview, setPreview] = useState(null)

  const handleFile = (file) => {
    if (!file) return
    setPreview(URL.createObjectURL(file))
    onFileSelect(file)
  }

  return (
    <div
      onClick={() => inputRef.current.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); handleFile(e.dataTransfer.files[0]) }}
      className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center
        cursor-pointer hover:border-blue-400 transition-colors"
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files[0])}
      />

      {/* TODO: غيري الأيقونة والنص كما تبين */}
      {preview
        ? <img src={preview} alt="preview" className="max-h-56 mx-auto rounded-xl" />
        : <>
            <div className="text-5xl mb-3">📷</div>
            <p className="text-gray-500 font-medium">Click or drag & drop a parking image</p>
            <p className="text-gray-400 text-sm mt-1">JPG, PNG supported</p>
          </>
      }
    </div>
  )
}
