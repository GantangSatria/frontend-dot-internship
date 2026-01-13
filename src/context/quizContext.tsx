"use client"

import { createContext, useContext, useState } from "react"
import { fetchQuestions } from "@/services/quizApi"
import { shuffleArray } from "@/utils/shuffle"
import { QuizState } from "@/types/quiz-state"

const QUIZ_DURATION = 60

interface QuizContextValue {
  state: QuizState
  startQuiz: () => Promise<void>
  answerQuestion: (answer: string) => void
  finishQuiz: () => void
  resetQuiz: () => void
}

export const QuizContext = createContext<QuizContextValue | null>(null)

const initialState: QuizState = {
  questions: [],
  currentIndex: 0,
  answers: [],
  timeLeft: QUIZ_DURATION,
  status: "IDLE",
}

export function QuizProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<QuizState>(initialState)

  const startQuiz = async () => {
    const questions = await fetchQuestions()

    const prepared = questions.map((q) => ({
      ...q,
      options: shuffleArray([
        q.correct_answer,
        ...q.incorrect_answers,
      ]),
    }))

    setState({
      questions: prepared,
      currentIndex: 0,
      answers: Array(prepared.length).fill(null),
      timeLeft: QUIZ_DURATION,
      status: "IN_PROGRESS",
    })
  }

  const answerQuestion = (answer: string) => {
    setState((prev) => {
      const answers = [...prev.answers]
      answers[prev.currentIndex] = answer

      const nextIndex = prev.currentIndex + 1
      const finished = nextIndex >= prev.questions.length

      return {
        ...prev,
        answers,
        currentIndex: nextIndex,
        status: finished ? "FINISHED" : "IN_PROGRESS",
      }
    })
  }

  const finishQuiz = () => {
    setState((prev) => ({ ...prev, status: "FINISHED" }))
  }

  const resetQuiz = () => {
    setState(initialState)
  }

  return (
    <QuizContext.Provider
      value={{ state, startQuiz, answerQuestion, finishQuiz, resetQuiz }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export const useQuizContext = () => {
  const ctx = useContext(QuizContext)
  if (!ctx) throw new Error("useQuizContext must be used inside QuizProvider")
  return ctx
}
