import { Question } from "./quiz"

export interface QuizState {
  questions: Question[]
  currentIndex: number
  answers: (string | null)[]
  timeLeft: number
  finished: boolean
}
