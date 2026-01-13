"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"
import { useRouter } from "next/navigation"
import { fetchQuestions } from "@/services/quizApi"
import { QuizState } from "@/types/quiz-state"
import { shuffleArray } from "@/utils/shuffle"

const QUIZ_DURATION = 60 * 1

interface QuizContextValue {
  state: QuizState
  answerQuestion: (answer: string) => void
  finishQuiz: () => void
  resetQuiz: () => Promise<void>
}

export const QuizContext = createContext<QuizContextValue | null>(null)

export const QuizProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const router = useRouter()

  const [state, setState] = useState<QuizState>({
    questions: [],
    currentIndex: 0,
    answers: [],
    timeLeft: QUIZ_DURATION,
    finished: false,
  })

  useEffect(() => {
    initQuiz()
  }, [])

    useEffect(() => {
    if (state.finished || state.questions.length === 0) return

    const timer = setInterval(() => {
        setState((prev) => {
        if (prev.timeLeft <= 1) {
            return { ...prev, timeLeft: 0, finished: true }
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 }
        })
    }, 1000)

    return () => clearInterval(timer)
    }, [state.finished, state.questions.length])

    useEffect(() => {
        if (state.finished) {
            router.push("/result")
        }
    }, [state.finished, router])


    const initQuiz = async () => {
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
        finished: false,
    })
    }

  const answerQuestion = (answer: string) => {
    setState((prev) => {
      const updatedAnswers = [...prev.answers]
      updatedAnswers[prev.currentIndex] = answer

      const nextIndex = prev.currentIndex + 1
      const isFinished = nextIndex >= prev.questions.length

    //   if (isFinished) {
    //     router.push("/result")
    //   }

      return {
        ...prev,
        answers: updatedAnswers,
        currentIndex: nextIndex,
        finished: isFinished,
      }
    })
  }

  const finishQuiz = () => {
    setState((prev) => ({ ...prev, finished: true }))
  }

  const resetQuiz = async () => {
    await initQuiz()
    router.push("/quiz")
  }

  return (
    <QuizContext.Provider
      value={{
        state,
        answerQuestion,
        finishQuiz,
        resetQuiz,
      }}
    >
      {children}
    </QuizContext.Provider>
  )
}

export const useQuizContext = () => {
  const context = useContext(QuizContext)
  if (!context) {
    throw new Error(
      "useQuizContext must be used within QuizProvider"
    )
  }
  return context
}
