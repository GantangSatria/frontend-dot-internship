"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/authContext"
import { useQuiz } from "@/hooks/useQuiz"
import { QuizHeader } from "@/components/quiz/quizheader"
import { QuestionCard } from "@/components/quiz/questionCard"

export default function QuizPage() {
  const router = useRouter()
  const { user, logout } = useAuth()
  const { state, answerQuestion, startQuiz } = useQuiz()

  useEffect(() => {
    if (!user) router.replace("/auth/login")
  }, [user])

  useEffect(() => {
    if (state.status === "IDLE") {
      startQuiz()
    }

    if (state.status === "FINISHED") {
      router.replace("/result")
    }
  }, [state.status])

  if (!user || state.status !== "IN_PROGRESS") return null

  const question = state.questions[state.currentIndex]
  if (!question) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <QuizHeader
        index={state.currentIndex}
        total={state.questions.length}
        timeLeft={state.timeLeft}
        onLogout={logout}
      />

      <main className="max-w-4xl mx-auto px-6 py-8">
        <QuestionCard
          question={question.question}
          options={question.options}
          onAnswer={answerQuestion}
        />
      </main>
    </div>
  )
}

