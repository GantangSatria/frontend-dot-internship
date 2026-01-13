import type React from "react"

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Card({ className = "", ...props }: CardProps) {
  return (
    <div
      className={`bg-white text-gray-900 rounded-xl p-6 shadow-md border border-gray-200 ${className}`}
      {...props}
    />
  )
}

export function CardHeader({ className = "", ...props }: CardProps) {
  return <div className={`mb-4 pb-4 border-b border-gray-200 ${className}`} {...props} />
}

export function CardTitle({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={`text-2xl font-bold text-gray-900 ${className}`} {...props} />
}

export function CardDescription({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={`text-gray-500 ${className}`} {...props} />
}

export function CardContent({ className = "", ...props }: CardProps) {
  return <div className={className} {...props} />
}

export function CardFooter({ className = "", ...props }: CardProps) {
  return (
    <div className={`mt-4 pt-4 border-t border-gray-200 flex gap-3 ${className}`} {...props} />
  )
}
