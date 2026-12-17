'use client'

interface ScoreGaugeProps {
  score: number
  maxScore: number
  level: 1 | 2
  riskLevel: 'critical' | 'high' | 'medium' | 'low'
}

export default function ScoreGauge({ score, maxScore, level, riskLevel }: ScoreGaugeProps) {
  const colorMap = {
    critical: { text: 'text-red-400', bg: 'bg-red-950/40', border: 'border-red-800', label: 'Critical Risk' },
    high:     { text: 'text-orange-400', bg: 'bg-orange-950/40', border: 'border-orange-800', label: 'High Risk' },
    medium:   { text: 'text-amber-400', bg: 'bg-amber-950/40', border: 'border-amber-800', label: 'Medium Risk' },
    low:      { text: 'text-green-400', bg: 'bg-green-950/40', border: 'border-green-800', label: level === 1 ? 'Level 1 Compliant' : 'Low Risk' },
  }

  const colors = colorMap[riskLevel]

  if (level === 1) {
    return (
      <div className={`rounded-2xl border ${colors.bg} ${colors.border} p-8 text-center`}>
        <p className="text-sm font-medium text-slate-400 mb-2">CMMC Level 1 — Practices Met</p>
        <p className={`text-7xl font-black ${colors.text} leading-none mb-1`}>{score}</p>
        <p className="text-slate-500 text-sm mb-4">out of {maxScore} required practices</p>
        <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${colors.text} ${colors.bg} ${colors.border}`}>
          {colors.label}
        </span>
        {score < 17 && (
          <p className="mt-4 text-sm text-slate-400">
            You need all 17 practices to self-attest. {17 - score} practice{17 - score !== 1 ? 's' : ''} remaining.
          </p>
        )}
      </div>
    )
  }

  return (
    <div className={`rounded-2xl border ${colors.bg} ${colors.border} p-8 text-center`}>
      <p className="text-sm font-medium text-slate-400 mb-2">Estimated SPRS Score</p>
      <p className={`text-7xl font-black ${colors.text} leading-none mb-1`}>{score}</p>
      <p className="text-slate-500 text-sm mb-4">out of {maxScore} possible points</p>
      <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border ${colors.text} ${colors.bg} ${colors.border}`}>
        {colors.label}
      </span>
      {score < 0 && (
        <p className="mt-4 text-sm text-red-400">
          A negative estimated SPRS score puts your contracts at immediate risk.
        </p>
      )}
      {score >= 0 && score < 70 && (
        <p className="mt-4 text-sm text-orange-400">
          Scores below 70 are a red flag during DoD contract reviews.
        </p>
      )}
      <p className="mt-4 text-xs text-slate-600">
        Self-assessment estimate based on your answers. Your official score is submitted to the DoD SPRS portal by a senior company official.
      </p>
    </div>
  )
}
