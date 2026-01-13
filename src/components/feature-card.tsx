import type { LucideIcon } from "lucide-react"
import { Card } from "./common/card"

interface FeatureCardProps {
  icon: LucideIcon
  title: string
  description: string
}

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <Card className="hover:shadow-lg transition-all border border-[#E5E7EB]">
      <Icon className="w-10 h-10 text-[#6366F1] mb-4" />
      <h4 className="font-semibold text-lg mb-2 text-[#0F172A]">{title}</h4>
      <p className="text-[#64748B]">{description}</p>
    </Card>
  )
}
