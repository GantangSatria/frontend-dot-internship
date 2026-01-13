"use client"

import { useRouter } from "next/navigation"
import { BarChart3, Clock } from "lucide-react"
import { Button } from "./common/button"
import { Card } from "./common/card"

export function HeroSection() {
  const router = useRouter()

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-5xl font-bold text-[#0F172A] leading-tight">
            Test Your Knowledge & Challenge Yourself
          </h2>

          <p className="text-xl text-[#64748B]">
            Take interactive quizzes with real-time feedback, track your progress,
            and master new subjects.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4">
            <Card className="p-4 border border-[#E5E7EB]">
              <BarChart3 className="w-8 h-8 text-[#6366F1] mb-2" />
              <p className="font-semibold text-[#0F172A]">Diverse Topics</p>
              <p className="text-sm text-[#64748B]">
                Thousands of questions across categories
              </p>
            </Card>

            <Card className="p-4 border border-[#E5E7EB]">
              <Clock className="w-8 h-8 text-[#22C55E] mb-2" />
              <p className="font-semibold text-[#0F172A]">Timed Quizzes</p>
              <p className="text-sm text-[#64748B]">
                Challenge yourself against the clock
              </p>
            </Card>
          </div>

          <Button
            onClick={() => router.push("/quiz")}
            className="bg-[#6366F1] hover:bg-[#4F46E5] text-white px-8 py-4 text-lg"
          >
            Start Your First Quiz
          </Button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-[#6366F1]/20 to-[#22C55E]/20 rounded-3xl blur-3xl" />
          <Card className="border-2 border-[#6366F1]/30">
            <div className="space-y-4">
              <div className="h-12 bg-[#6366F1]/10 rounded-lg animate-pulse" />
              <div className="space-y-3">
                <div className="h-10 bg-[#22C55E]/10 rounded-lg animate-pulse" />
                <div className="h-10 bg-[#22C55E]/10 rounded-lg animate-pulse" />
                <div className="h-10 bg-[#22C55E]/10 rounded-lg animate-pulse" />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
