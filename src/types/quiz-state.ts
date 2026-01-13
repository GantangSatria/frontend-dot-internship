import { QuizQuestion } from "./quiz"

export interface QuizState {
  questions: QuizQuestion[]
  currentIndex: number
  answers: (string | null)[]
  timeLeft: number
  status: "IDLE" | "IN_PROGRESS" | "FINISHED"
}
