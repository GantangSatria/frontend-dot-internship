"use client"

interface Props {
  option: string
  onSelect: () => void
}

export function OptionButton({ option, onSelect }: Props) {
  return (
    <button
      onClick={onSelect}
      className="w-full p-4 text-left rounded-lg border-2 border-gray-200
                 hover:border-blue-500 hover:bg-gray-50
                 transition-all flex items-center gap-3"
    >
      <div className="w-6 h-6 rounded-full border-2 border-gray-400" />
      <span
        className="flex-1"
        dangerouslySetInnerHTML={{ __html: option }}
      />
    </button>
  )
}
