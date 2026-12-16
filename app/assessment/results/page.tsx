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

  const isLevel1 = result.level === 1

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">

        <div className="text-center mb-2">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            isLevel1
              ? 'bg-blue-950 text-blue-400 border border-blue-800'
              : 'bg-amber-950 text-amber-400 border border-amber-800'
          }`}>
            {isLevel1 ? 'CMMC Level 1 — FCI' : 'CMMC Level 2 — CUI'}
          </span>
          <h1 className="text-2xl font-bold text-white mt-4">Your CMMC Assessment Results</h1>
          <p className="text-slate-500 text-sm mt-1">
            {isLevel1
              ? 'Based on your answers to 8 questions covering all 17 Level 1 practices'
              : 'Based on your answers to 13 key security practices'}
          </p>
        </div>

        <ScoreGauge
          score={result.sprsScore}
          maxScore={result.maxScore}
          level={result.level}
          riskLevel={result.riskLevel}
        />

        {result.criticalGaps.length > 0 && (
          <div>
            <h2 className="font-semibold text-slate-200 mb-3">
              {result.criticalGaps.length} Gap{result.criticalGaps.length !== 1 ? 's' : ''} Found
            </h2>
            <div className="space-y-3">
              {result.criticalGaps.map((gap, i) => (
                <GapCard key={gap.questionId} gap={gap} index={i} />
              ))}
            </div>
          </div>
        )}

        {result.criticalGaps.length === 0 && (
          <div className="bg-green-950/40 border border-green-800 rounded-2xl p-6 text-center">
            <p className="text-green-400 font-semibold">No gaps found — you meet all required practices.</p>
            {isLevel1 && (
              <p className="text-green-600 text-sm mt-1">
                You&apos;re ready to complete your annual CMMC Level 1 self-attestation.
              </p>
            )}
          </div>
        )}

        <DomainBreakdown domainScores={result.domainScores} />

        {!submitted ? (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-7">
            <h3 className="font-bold text-white text-lg mb-1">Get your full remediation plan</h3>
            <p className="text-slate-400 text-sm mb-5">
              {isLevel1
                ? "We'll send you step-by-step guidance to close every gap and prepare your Level 1 self-attestation package."
                : "We'll send you a step-by-step guide to fix every gap — including the exact policies and technical steps for each practice."}
            </p>
            <form onSubmit={handleEmailSubmit} className="flex gap-3">
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="your@company.com"
                required
                className="flex-1 px-4 py-3 rounded-xl bg-slate-900 text-slate-100 text-sm placeholder-slate-600 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              />
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-3 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold rounded-xl transition-colors disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Report'}
              </button>
            </form>
          </div>
        ) : (
          <div className="bg-green-950/40 border border-green-800 rounded-2xl p-7 text-center">
            <p className="text-green-400 font-semibold text-lg">Report sent.</p>
            <p className="text-green-600 text-sm mt-1">Check your inbox — your remediation plan is on the way.</p>
          </div>
        )}

        <div className="text-center pt-2 pb-6">
          <p className="text-sm text-slate-500 mb-3">
            {isLevel1
              ? 'Need full CUI protection or Level 2 compliance?'
              : 'Ready to fix these gaps and get certified?'}
          </p>
          <a
            href="/pricing"
            className="inline-block px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold rounded-xl transition-colors"
          >
            {isLevel1 ? 'Upgrade to Full CMMC Assessment' : 'Start Full CMMC Assessment'}
          </a>
        </div>

      </div>
    </div>
  )
}
