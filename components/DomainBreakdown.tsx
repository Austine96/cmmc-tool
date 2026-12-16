'use client'

import type { DomainScore } from '@/types/assessment'

interface DomainBreakdownProps {
  domainScores: DomainScore[]
}

export default function DomainBreakdown({ domainScores }: DomainBreakdownProps) {
  const sorted = [...domainScores].sort((a, b) => a.percentage - b.percentage)

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-5">Score by Domain</h3>
      <div className="space-y-4">
        {sorted.map(d => (
          <div key={d.domain}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-gray-700">{d.domain}</span>
              <span className={`font-medium ${d.percentage < 50 ? 'text-red-600' : d.percentage < 80 ? 'text-orange-500' : 'text-green-600'}`}>
                {d.score}/{d.maxScore}
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all ${
                  d.percentage < 50 ? 'bg-red-500' : d.percentage < 80 ? 'bg-orange-400' : 'bg-green-500'
                }`}
                style={{ width: `${d.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
