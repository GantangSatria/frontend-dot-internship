interface ProgressRingProps {
  percentage: number
  size?: number
  strokeWidth?: number
}

export function ProgressRing({
  percentage,
  size = 180,
  strokeWidth = 8,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset =
    circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-4">
      <svg
        width={size}
        height={size}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />

        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#2563EB"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            transition: "stroke-dashoffset 1s ease",
          }}
        />
      </svg>

      <div className="text-center">
        <p
          className="text-4xl font-bold"
          style={{ color: "#2563EB" }}
        >
          {percentage}%
        </p>
        <p
          className="text-sm"
          style={{ color: "#6B7280" }}
        >
          Skor Anda
        </p>
      </div>
    </div>
  )
}
