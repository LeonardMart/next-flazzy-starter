'use client'

type PopupLoaderProps = {
  show?: boolean
  text?: string
}

export default function PopupLoader({
  show = true,
  text = 'Generating Page...',
}: PopupLoaderProps) {
  if (!show) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

      <div className="flex flex-col items-center gap-4 px-8 py-6 bg-white rounded-xl shadow-2xl">

        {/* Spinner */}
        <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>

        {/* Text */}
        <p className="text-sm font-semibold text-gray-700">
          {text}
        </p>

      </div>

    </div>
  )
}
