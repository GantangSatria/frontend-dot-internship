import type React from "react"

interface StatBoxProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string
  value: number | string
  icon?: React.ReactNode
  variant?: "default" | "success" | "warning" | "danger"
}

export function StatBox({ label, value, icon, variant = "default", className, ...props }: StatBoxProps) {
  const variantStyles = {
    default: "bg-muted/30 border-border",
    success: "bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800",
    warning: "bg-yellow-50 dark:bg-yellow-950 border-yellow-200 dark:border-yellow-800",
    danger: "bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800",
  }

  const textVariantStyles = {
    default: "text-foreground",
    success: "text-green-600 dark:text-green-400",
    warning: "text-yellow-600 dark:text-yellow-400",
    danger: "text-red-600 dark:text-red-400",
  }

  const labelStyles = {
    default: "text-muted-foreground",
    success: "text-green-600/70 dark:text-green-300/70",
    warning: "text-yellow-600/70 dark:text-yellow-300/70",
    danger: "text-red-600/70 dark:text-red-300/70",
  }

  return (
    <div className={`flex items-center gap-4 p-6 rounded-xl border ${variantStyles[variant]} ${className}`} {...props}>
      {icon && <div className={`text-2xl ${textVariantStyles[variant]}`}>{icon}</div>}
      <div className="flex flex-col gap-1">
        <p className={`text-sm font-medium ${labelStyles[variant]}`}>{label}</p>
        <p className={`text-3xl font-bold ${textVariantStyles[variant]}`}>{value}</p>
      </div>
    </div>
  )
}
