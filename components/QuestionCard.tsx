'use client'

import type { Question, Answer } from '@/types/assessment'

interface QuestionCardProps {
  question: Question
  selectedAnswer: Answer
  onAnswer: (answer: Answer) => void
}

const domainColors: Record<string, string> = {
  'Identification & Authentication': 'bg-purple-100 text-purple-700',
  'Access Control': 'bg-blue-100 text-blue-700',
  'Audit & Accountability': 'bg-yellow-100 text-yellow-700',
  'Awareness & Training': 'bg-green-100 text-green-700',
  'Configuration Management': 'bg-orange-100 text-orange-700',
  'Incident Response': 'bg-red-100 text-red-700',
  'Media Protection': 'bg-indigo-100 text-indigo-700',
  'Physical Protection': 'bg-teal-100 text-teal-700',
  'Risk Assessment': 'bg-pink-100 text-pink-700',
  'Security Assessment': 'bg-cyan-100 text-cyan-700',
  'System & Communications Protection': 'bg-violet-100 text-violet-700',
  'System & Information Integrity': 'bg-lime-100 text-lime-700',
  'Personnel Security': 'bg-amber-100 text-amber-700',
  'Maintenance': 'bg-gray-100 text-gray-700',
}

export default function QuestionCard({ question, selectedAnswer, onAnswer }: QuestionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex flex-wrap gap-2 mb-5">
        {question.domains.map(domain => (
          <span
            key={domain}
            className={`text-xs font-medium px-2.5 py-1 rounded-full ${domainColors[domain] ?? 'bg-gray-100 text-gray-700'}`}
          >
            {domain}
          </span>
        ))}
      </div>

      <h2 className="text-xl font-semibold text-gray-900 leading-snug mb-3">
        {question.text}
      </h2>

      <p className="text-sm text-gray-500 mb-7 leading-relaxed">
        {question.subtext}
      </p>

      <div className="space-y-3">
        {question.options.map(option => {
          const isSelected = selectedAnswer === option.value
          return (
            <button
              key={option.value}
              onClick={() => onAnswer(option.value)}
              className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-all duration-150 ${
                isSelected
                  ? 'border-blue-600 bg-blue-50 text-blue-900 font-medium'
                  : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50 text-gray-700'
              }`}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
