"use client"

import { OptionButton } from "./optionButton"

interface Props {
  question: string
  options: string[]
  onAnswer: (option: string) => void
}

export function QuestionCard({ question, options, onAnswer }: Props) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md border space-y-6">
      <h2
        className="text-2xl font-bold leading-tight"
        dangerouslySetInnerHTML={{ __html: question }}
      />

      <div className="space-y-3">
        {options.map((opt) => (
          <OptionButton
            key={opt}
            option={opt}
            onSelect={() => onAnswer(opt)}
          />
        ))}
      </div>
    </div>
  )
}
