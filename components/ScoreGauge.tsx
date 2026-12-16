'use client'

interface ScoreGaugeProps {
  score: number
  riskLevel: 'critical' | 'high' | 'medium' | 'low'
}

export default function ScoreGauge({ score, riskLevel }: ScoreGaugeProps) {
  const colorMap = {
    critical: { text: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', label: 'CRITICAL RISK' },
    high:     { text: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', label: 'HIGH RISK' },
    medium:   { text: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', label: 'MEDIUM RISK' },
    low:      { text: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', label: 'LOW RISK' },
  }

  const colors = colorMap[riskLevel]

  return (
    <div className={`rounded-2xl border-2 ${colors.bg} ${colors.border} p-8 text-center`}>
      <p className="text-sm font-semibold tracking-widest uppercase text-gray-500 mb-2">
        Your SPRS Score
      </p>
      <p className={`text-7xl font-black ${colors.text} leading-none mb-3`}>
        {score}
      </p>
      <p className="text-sm text-gray-500 mb-4">out of 110 possible points</p>
      <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${colors.text} ${colors.bg} border ${colors.border}`}>
        {colors.label}
      </span>
      {score < 0 && (
        <p className="mt-4 text-sm text-red-600 font-medium">
          A negative SPRS score puts your contracts at immediate risk.
        </p>
      )}
      {score >= 0 && score < 70 && (
        <p className="mt-4 text-sm text-orange-600">
          Scores below 70 are a red flag during DoD contract reviews.
        </p>
      )}
    </div>
  )
}
