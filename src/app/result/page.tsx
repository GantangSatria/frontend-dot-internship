"use client"

import { useQuiz } from "@/hooks/useQuiz"

export default function ResultPage() {
  const { state, resetQuiz } = useQuiz()

  const total = state.questions.length
  const answered = state.answers.filter(Boolean).length

  const correct = state.answers.filter(
    (ans, i) =>
      ans === state.questions[i]?.correct_answer
  ).length

  return (
    <div>
      <h2>Hasil Kuis</h2>
      <p>Total Soal: {total}</p>
      <p>Dijawab: {answered}</p>
      <p>Benar: {correct}</p>
      <p>Salah: {answered - correct}</p>

      <button onClick={resetQuiz}>Ulangi Quiz</button>
    </div>
  )
}
