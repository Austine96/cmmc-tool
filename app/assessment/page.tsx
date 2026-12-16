'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import QuestionCard from '@/components/QuestionCard'
import ProgressBar from '@/components/ProgressBar'
import { questions } from '@/lib/questions'
import { calculateScore } from '@/lib/scoring'
import type { Answer } from '@/types/assessment'

export default function AssessmentPage() {
  const router = useRouter()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, Answer>>({})
  const [selectedAnswer, setSelectedAnswer] = useState<Answer>(null)

  const currentQuestion = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1

  function handleAnswer(answer: Answer) {
    setSelectedAnswer(answer)
  }

  function handleNext() {
    if (!selectedAnswer) return

    const newAnswers = { ...answers, [currentQuestion.id]: selectedAnswer }
    setAnswers(newAnswers)
    setSelectedAnswer(null)

    if (isLast) {
      const result = calculateScore(newAnswers)
      sessionStorage.setItem('cmmc_result', JSON.stringify(result))
      sessionStorage.setItem('cmmc_answers', JSON.stringify(newAnswers))
      router.push('/assessment/results')
    } else {
      setCurrentIndex(currentIndex + 1)
    }
  }

  function handleBack() {
    if (currentIndex === 0) return
    setCurrentIndex(currentIndex - 1)
    setSelectedAnswer(answers[questions[currentIndex - 1].id] ?? null)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <ProgressBar current={currentIndex + 1} total={questions.length} />
        </div>

        <QuestionCard
          question={currentQuestion}
          selectedAnswer={selectedAnswer ?? answers[currentQuestion.id] ?? null}
          onAnswer={handleAnswer}
        />

        <div className="flex justify-between mt-6">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="px-6 py-3 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!selectedAnswer && !answers[currentQuestion.id]}
            className="px-8 py-3 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isLast ? 'See My Score' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  )
}
