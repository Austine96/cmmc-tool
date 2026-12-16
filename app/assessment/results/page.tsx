'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import ScoreGauge from '@/components/ScoreGauge'
import DomainBreakdown from '@/components/DomainBreakdown'
import GapCard from '@/components/GapCard'
import type { AssessmentResult } from '@/types/assessment'

export default function ResultsPage() {
  const router = useRouter()
  const [result, setResult] = useState<AssessmentResult | null>(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const stored = sessionStorage.getItem('cmmc_result')
    if (!stored) {
      router.push('/assessment')
      return
    }
    setResult(JSON.parse(stored))
  }, [router])

  async function handleEmailSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email || !result) return

    setSubmitting(true)
    try {
      await fetch('/api/save-assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          sprs_score: result.sprsScore,
          risk_level: result.riskLevel,
          practices_at_risk: result.practicesAtRisk,
          answers: JSON.parse(sessionStorage.getItem('cmmc_answers') ?? '{}'),
        }),
      })
      setSubmitted(true)
    } catch {
      // fail silently — don't block the user
    } finally {
      setSubmitting(false)
    }
  }

  if (!result) return null

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        <div className="text-center mb-2">
          <h1 className="text-2xl font-bold text-gray-900">Your CMMC Assessment Results</h1>
          <p className="text-gray-500 text-sm mt-1">Based on your answers to 13 key security practices</p>
        </div>

        <ScoreGauge score={result.sprsScore} riskLevel={result.riskLevel} />

        {result.criticalGaps.length > 0 && (
          <div>
            <h2 className="font-semibold text-gray-900 mb-3">
              {result.criticalGaps.length} Gap{result.criticalGaps.length !== 1 ? 's' : ''} Found
            </h2>
            <div className="space-y-3">
              {result.criticalGaps.map((gap, i) => (
                <GapCard key={gap.questionId} gap={gap} index={i} />
              ))}
            </div>
          </div>
        )}

        <DomainBreakdown domainScores={result.domainScores} />

        {!submitted ? (
          <div className="bg-blue-900 rounded-2xl p-7 text-white">
            <h3 className="font-bold text-lg mb-1">Get your full remediation plan</h3>
            <p className="text-blue-200 text-sm mb-5">
              We&apos;ll send you a step-by-step guide to fix every gap — including the exact policies and technical steps for each practice.
            </p>
            <form onSubmit={handleEmailSubmit} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@company.com"
                required
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-3 bg-blue-500 hover:bg-blue-400 text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Report'}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-7 text-center">
            <p className="text-green-800 font-semibold text-lg">Report sent.</p>
            <p className="text-green-600 text-sm mt-1">Check your inbox — your remediation plan is on the way.</p>
          </div>
        )}

        <div className="text-center pt-2 pb-6">
          <p className="text-sm text-gray-500 mb-3">Ready to fix these gaps and get certified?</p>
          <button className="px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors">
            Start Full CMMC Assessment
          </button>
        </div>

      </div>
    </div>
  )
}
