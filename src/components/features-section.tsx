import { Trophy, Brain, Clock } from "lucide-react"
import { FeatureCard } from "./feature-card"

const features = [
  {
    icon: Trophy,
    title: "Track Progress",
    description: "Monitor your scores and improvement over time with detailed analytics",
  },
  {
    icon: Brain,
    title: "Adaptive Learning",
    description: "Questions tailored to your skill level for optimal learning",
  },
  {
    icon: Clock,
    title: "Resume Anytime",
    description: "Close the browser and pick up where you left off",
  },
]

export function FeaturesSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold mb-3 text-[#0F172A]">
          Why Choose Quiz App?
        </h3>
        <p className="text-lg text-[#64748B]">
          Everything you need to learn effectively
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature, i) => (
          <FeatureCard key={i} {...feature} />
        ))}
      </div>
    </section>
  )
}
