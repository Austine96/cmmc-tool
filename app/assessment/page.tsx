'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import QuestionCard from '@/components/QuestionCard'
import ProgressBar from '@/components/ProgressBar'
import { level1Questions, level2Questions } from '@/lib/questions'
import { calculateScore } from '@/lib/scoring'
import type { Answer, ContractType } from '@/types/assessment'

type Step = 'routing' | 'clarify' | 'questions'

function RoutingStep({
  onSelect,
  onUnsure,
}: {
  onSelect: (type: ContractType) => void
  onUnsure: () => void
}) {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full">
        <div className="text-center mb-10">
          <span className="text-amber-400 text-xs font-semibold tracking-wide uppercase">Step 1 of 2</span>
          <h1 className="text-3xl font-bold text-white mt-3 mb-3">What type of information does your DoD contract involve?</h1>
          <p className="text-slate-400 text-sm leading-relaxed">Your answer determines which CMMC level you need. This takes 10 seconds.</p>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => onSelect('fci')}
            className="w-full text-left bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-amber-500/50 rounded-xl p-5 transition-all group"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-white font-semibold text-sm mb-1">FCI — Federal Contract Information</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Information created or provided by the government in a contract to develop or deliver a product or service.
                  All DoD contractors handle FCI.
                </p>
              </div>
              <span className="shrink-0 mt-0.5 text-xs font-bold text-slate-500 group-hover:text-amber-400 transition-colors bg-slate-900 px-2 py-1 rounded-md">Level 1</span>
            </div>
            <p className="text-slate-500 text-xs mt-3">17 practices · Self-attestation · FAR 52.204-21</p>
          </button>

          <button
            onClick={() => onSelect('cui')}
            className="w-full text-left bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-amber-500/50 rounded-xl p-5 transition-all group"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-white font-semibold text-sm mb-1">CUI — Controlled Unclassified Information</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Sensitive technical data, blueprints, specifications, or other information the government has marked as controlled.
                  Typically found in defense manufacturing, R&amp;D, and engineering contracts.
                </p>
              </div>
              <span className="shrink-0 mt-0.5 text-xs font-bold text-slate-500 group-hover:text-amber-400 transition-colors bg-slate-900 px-2 py-1 rounded-md">Level 2</span>
            </div>
            <p className="text-slate-500 text-xs mt-3">110 practices · Estimated SPRS score · DFARS 252.204-7012</p>
          </button>

          <button
            onClick={onUnsure}
            className="w-full text-left bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl px-5 py-4 transition-all"
          >
            <p className="text-slate-400 text-sm font-medium">I&apos;m not sure — help me figure it out →</p>
          </button>
        </div>
      </div>
    </div>
  )
}

function ClarifyStep({
  onSelect,
  onBack,
}: {
  onSelect: (type: ContractType) => void
  onBack: () => void
}) {
  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-16">
      <div className="max-w-xl w-full">
        <button onClick={onBack} className="text-slate-500 hover:text-slate-300 text-sm mb-8 flex items-center gap-1 transition-colors">
          ← Back
        </button>

        <h2 className="text-2xl font-bold text-white mb-3">How to find out which level you need</h2>
        <p className="text-slate-400 text-sm leading-relaxed mb-8">
          Look at the clauses listed in your DoD contract or solicitation.
        </p>

        <div className="space-y-3 mb-8">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <p className="text-white font-semibold text-sm mb-1">Found DFARS clause 252.204-7012?</p>
            <p className="text-slate-400 text-sm">Your contract involves CUI. You need CMMC Level 2 and must report cyber incidents to the DoD within 72 hours.</p>
            <button
              onClick={() => onSelect('cui')}
              className="mt-4 text-amber-400 hover:text-amber-300 text-sm font-semibold transition-colors"
            >
              Start Level 2 assessment →
            </button>
          </div>

          <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
            <p className="text-white font-semibold text-sm mb-1">Only see FAR clause 52.204-21?</p>
            <p className="text-slate-400 text-sm">Your contract involves FCI only. You need CMMC Level 1 — 17 practices, annual self-attestation.</p>
            <button
              onClick={() => onSelect('fci')}
              className="mt-4 text-amber-400 hover:text-amber-300 text-sm font-semibold transition-colors"
            >
              Start Level 1 assessment →
            </button>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-5">
            <p className="text-slate-300 font-semibold text-sm mb-1">Still not sure?</p>
            <p className="text-slate-500 text-sm">Start with Level 1. It covers the foundational practices that every DoD contractor needs regardless of level.</p>
            <button
              onClick={() => onSelect('fci')}
              className="mt-4 text-slate-400 hover:text-slate-300 text-sm font-semibold transition-colors"
            >
              Start with Level 1 →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AssessmentPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>('routing')
  const [contractType, setContractType] = useState<ContractType | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, Answer>>({})
  const [selectedAnswer, setSelectedAnswer] = useState<Answer>(null)

  const questions = contractType === 'fci' ? level1Questions : level2Questions
  const currentQuestion = questions[currentIndex]
  const isLast = currentIndex === questions.length - 1

  function startAssessment(type: ContractType) {
    setContractType(type)
    setCurrentIndex(0)
    setAnswers({})
    setSelectedAnswer(null)
    setStep('questions')
  }

  function handleAnswer(answer: Answer) {
    setSelectedAnswer(answer)
  }

  function handleNext() {
    if (!selectedAnswer) return

    const newAnswers = { ...answers, [currentQuestion.id]: selectedAnswer }
    setAnswers(newAnswers)
    setSelectedAnswer(null)

    if (isLast) {
      const result = calculateScore(newAnswers, contractType!)
      sessionStorage.setItem('cmmc_result', JSON.stringify(result))
      sessionStorage.setItem('cmmc_answers', JSON.stringify(newAnswers))
      router.push('/assessment/results')
    } else {
      setCurrentIndex(currentIndex + 1)
    }
  }

  function handleBack() {
    if (currentIndex === 0) {
      setStep('routing')
      setContractType(null)
      setCurrentIndex(0)
      setAnswers({})
      setSelectedAnswer(null)
      return
    }
    setCurrentIndex(currentIndex - 1)
    setSelectedAnswer(answers[questions[currentIndex - 1].id] ?? null)
  }

  if (step === 'routing') {
    return <RoutingStep onSelect={startAssessment} onUnsure={() => setStep('clarify')} />
  }

  if (step === 'clarify') {
    return <ClarifyStep onSelect={startAssessment} onBack={() => setStep('routing')} />
  }

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-5 flex items-center justify-between">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            contractType === 'fci'
              ? 'bg-blue-950 text-blue-400 border border-blue-800'
              : 'bg-amber-950 text-amber-400 border border-amber-800'
          }`}>
            {contractType === 'fci' ? 'CMMC Level 1 — FCI' : 'CMMC Level 2 — CUI'}
          </span>
          <span className="text-slate-600 text-xs">
            {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <div className="mb-6">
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
            className="px-6 py-3 rounded-xl text-sm font-medium text-slate-500 hover:text-slate-300 transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={!selectedAnswer && !answers[currentQuestion.id]}
            className="px-8 py-3 rounded-xl text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-black disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {isLast ? 'See My Score' : 'Next Question'}
          </button>
        </div>
      </div>
    </div>
  )
}
