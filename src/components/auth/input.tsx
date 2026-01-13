import type React from "react"

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function Input({ label, error, className = "", ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}

      <input
        className={`w-full px-4 py-3 bg-white border rounded-lg text-gray-900
          border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500
          focus:border-transparent transition-all
          ${error ? "border-red-500" : ""}
          ${className}`}
        {...props}
      />

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  )
}
