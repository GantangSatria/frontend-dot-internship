"use client"

import { Clock, LogOut } from "lucide-react"

interface Props {
  index: number
  total: number
  timeLeft: number
  onLogout: () => void
}

export function QuizHeader({ index, total, timeLeft, onLogout }: Props) {
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60
  const progress = ((index + 1) / total) * 100

  return (
    <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
      <div className="max-w-4xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-sm font-semibold text-gray-600">
          Soal {index + 1} / {total}
        </div>

        <div className="flex items-center gap-4">
          <div
            className={`flex items-center gap-2 px-3 py-2 rounded-lg font-semibold ${
              timeLeft < 60
                ? "bg-red-100 text-red-600"
                : "bg-blue-100 text-blue-600"
            }`}
          >
            <Clock className="w-4 h-4" />
            {minutes}:{seconds.toString().padStart(2, "0")}
          </div>

          <button
            onClick={onLogout}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <LogOut className="w-5 h-5 text-gray-500" />
          </button>
        </div>
      </div>

      <div className="h-1 bg-gray-200">
        <div
          className="h-full bg-blue-600 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  )
}
