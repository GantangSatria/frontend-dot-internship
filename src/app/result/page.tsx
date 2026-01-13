"use client"

import { useRouter } from "next/navigation"
import { useQuiz } from "@/hooks/useQuiz"
import { Button } from "@/components/common/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/common/card"
import { StatBox } from "@/components/result/stat-box"
import { ProgressRing } from "@/components/result/progress-ring"
import {
  CheckCircle,
  XCircle,
  HelpCircle,
  RotateCcw,
  Home,
} from "lucide-react"

export default function ResultPage() {
  const { state, resetQuiz } = useQuiz()
  const router = useRouter()

  const total = state.questions.length
  const answered = state.answers.filter(Boolean).length

  const correct = state.answers.filter(
    (ans, i) => ans === state.questions[i]?.correct_answer
  ).length

  const incorrect = answered - correct
  const skipped = total - answered
  const percentage =
    total > 0 ? Math.round((correct / total) * 100) : 0

  const getPerformanceLevel = () => {
    if (percentage >= 80)
      return { text: "Excellent", color: "text-green-600" }
    if (percentage >= 60)
      return { text: "Good", color: "text-blue-600" }
    if (percentage >= 40)
      return { text: "Fair", color: "text-yellow-600" }
    return { text: "Needs Improvement", color: "text-red-600" }
  }

  const performance = getPerformanceLevel()

  const handleReset = () => {
    resetQuiz()
    router.push("/quiz")
  }

  const handleHome = () => {
    resetQuiz()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-2">
            Hasil Kuis
          </h1>
          <p className="text-gray-500 text-lg">
            Quiz selesai! Berikut performa Anda
          </p>
        </div>

        <Card className="mb-8 bg-gradient-to-br from-blue-50 to-indigo-50">
          <CardContent className="pt-8 pb-8 flex flex-col items-center gap-6">
            <ProgressRing percentage={percentage} />
            <div className="text-center">
              <p
                className={`text-2xl font-semibold mb-2 ${performance.color}`}
              >
                {performance.text}
              </p>
              <p className="text-gray-600">
                Anda menjawab {correct} dari {total} soal
                dengan benar
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatBox
            label="Total Soal"
            value={total}
            icon="📋"
          />
          <StatBox
            label="Dijawab"
            value={answered}
            icon={<CheckCircle className="w-6 h-6" />}
            variant="success"
          />
          <StatBox
            label="Benar"
            value={correct}
            icon={<CheckCircle className="w-6 h-6" />}
            variant="success"
          />
          <StatBox
            label="Salah"
            value={incorrect}
            icon={<XCircle className="w-6 h-6" />}
            variant="danger"
          />
        </div>

        {/* Skipped */}
        {skipped > 0 && (
          <Card className="mb-8 bg-yellow-50 border-yellow-200">
            <CardContent className="flex items-center gap-3 py-4">
              <HelpCircle className="w-6 h-6 text-yellow-600" />
              <div>
                <p className="font-semibold text-yellow-600">
                  {skipped} soal tidak dijawab
                </p>
                <p className="text-sm text-yellow-600/70">
                  Soal yang tidak dijawab tidak dihitung
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Rincian Hasil</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <ResultRow
              icon={<CheckCircle className="text-green-600" />}
              label="Jawaban Benar"
              value={correct}
            />
            <ResultRow
              icon={<XCircle className="text-red-600" />}
              label="Jawaban Salah"
              value={incorrect}
            />
            {skipped > 0 && (
              <ResultRow
                icon={
                  <HelpCircle className="text-yellow-600" />
                }
                label="Tidak Dijawab"
                value={skipped}
              />
            )}
          </CardContent>
        </Card>

        <Card>
          <CardFooter className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleReset}
              variant="primary"
              size="lg"
              className="flex-1 gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Ulangi Quiz
            </Button>
            <Button
              onClick={handleHome}
              variant="secondary"
              size="lg"
              className="flex-1 gap-2"
            >
              <Home className="w-5 h-5" />
              Beranda
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}

function ResultRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: number
}) {
  return (
    <div className="flex items-center justify-between p-4 bg-gray-100 rounded-lg">
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      <span className="text-2xl font-bold">{value}</span>
    </div>
  )
}
