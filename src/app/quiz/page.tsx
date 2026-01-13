"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/authContext"
import { useQuiz } from "@/hooks/useQuiz"

export default function QuizPage() {
  const router = useRouter()
  const { user } = useAuth()
  const { state, answerQuestion } = useQuiz()

  useEffect(() => {
    if (!user) {
      router.replace("/auth/login")
    }
  }, [user, router])

  if (!user) return null

  if (state.questions.length === 0) {
    return <p>Loading quiz...</p>
  }

  if (state.finished) return null

  const question = state.questions[state.currentIndex]

  if (!question) return null

  return (
    <div>
      <h3>
        Soal {state.currentIndex + 1} / {state.questions.length}
      </h3>

      <p dangerouslySetInnerHTML={{ __html: question.question }} />

      <div>
        {question.options.map((opt) => (
          <button
            key={opt}
            onClick={() => answerQuestion(opt)}
          >
            <span dangerouslySetInnerHTML={{ __html: opt }} />
          </button>
        ))}
      </div>

      <p>⏱ Sisa waktu: {state.timeLeft} detik</p>
    </div>
  )
}
