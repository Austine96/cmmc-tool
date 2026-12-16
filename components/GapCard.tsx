'use client'

import type { Gap } from '@/types/assessment'

interface GapCardProps {
  gap: Gap
  index: number
}

const severityConfig = {
  critical: { label: 'Critical', color: 'bg-red-100 text-red-700 border-red-200' },
  high:     { label: 'High',     color: 'bg-orange-100 text-orange-700 border-orange-200' },
  medium:   { label: 'Medium',   color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
}

export default function GapCard({ gap, index }: GapCardProps) {
  const config = severityConfig[gap.severity]

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="text-xs font-bold text-gray-400 mt-0.5">#{index + 1}</span>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${config.color}`}>
          {config.label}
        </span>
      </div>
      <p className="text-sm font-medium text-gray-800 leading-snug mb-3">
        {gap.questionText}
      </p>
      <div className="flex flex-wrap gap-1.5">
        {gap.domains.map(d => (
          <span key={d} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
            {d}
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-3">
        Impact: {gap.pointsLost} practice{gap.pointsLost !== 1 ? 's' : ''} at risk
      </p>
    </div>
  )
}
