'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'

interface Section {
  id: string
  title: string
  content: string
}

interface Ssp {
  id: string
  company_name: string
  sections: Section[]
  sprs_score: number | null
  risk_level: string | null
  created_at: string
}

export default function SspViewer({
  ssp,
  hasCompanyInfo,
}: {
  ssp: Ssp | null
  hasCompanyInfo: boolean
}) {
  const router = useRouter()
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState('')
  const [activeSection, setActiveSection] = useState<string | null>(null)
  const printRef = useRef<HTMLDivElement>(null)

  async function generate() {
    if (!hasCompanyInfo) {
      router.push('/onboarding?next=/dashboard/ssp')
      return
    }
    setGenerating(true)
    setError('')
    try {
      const res = await fetch('/api/generate/ssp', { method: 'POST' })
      const data = await res.json()
      if (!res.ok) {
        if (data.needsOnboarding) {
          router.push('/onboarding?next=/dashboard/ssp')
          return
        }
        throw new Error(data.error)
      }
      router.refresh()
    } catch {
      setError('Something went wrong. Please try again.')
      setGenerating(false)
    }
  }

  function handlePrint() {
    window.print()
  }

  if (!ssp) {
    return (
      <div className="min-h-screen bg-slate-900 py-10 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <a href="/dashboard" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
              ← Back to dashboard
            </a>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8 text-center">
            <div className="w-12 h-12 bg-amber-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white mb-2">System Security Plan</h1>
            <p className="text-slate-400 text-sm mb-6 max-w-md mx-auto">
              Your AI-generated SSP documents every NIST 800-171 control, tailored to your company&apos;s environment and assessment results.
            </p>
            {!hasCompanyInfo && (
              <p className="text-amber-400 text-sm mb-4 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-3">
                You&apos;ll need to complete your company setup first — takes about 2 minutes.
              </p>
            )}
            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
            <button
              onClick={generate}
              disabled={generating}
              className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-50 text-sm"
            >
              {generating ? (
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Generating — this takes about 30 seconds…
                </span>
              ) : 'Generate my SSP'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  const active = activeSection ?? ssp.sections[0]?.id

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Print styles */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          .print-content { padding: 2rem; color: #000; background: #fff; }
          .section-content { font-size: 11pt; line-height: 1.6; }
        }
      `}</style>

      {/* Header */}
      <div className="no-print border-b border-slate-800 px-4 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a href="/dashboard" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
              ← Dashboard
            </a>
            <span className="text-slate-700">|</span>
            <div>
              <span className="text-white font-semibold text-sm">System Security Plan</span>
              <span className="text-slate-500 text-xs ml-2">
                {ssp.company_name} · Generated {new Date(ssp.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {ssp.sprs_score !== null && (
              <span className="text-xs text-slate-400">
                SPRS score at generation: <span className="text-white font-semibold">{ssp.sprs_score}/110</span>
              </span>
            )}
            <button
              onClick={generate}
              disabled={generating}
              className="text-xs px-3 py-1.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors disabled:opacity-50"
            >
              {generating ? 'Regenerating…' : 'Regenerate'}
            </button>
            <button
              onClick={handlePrint}
              className="text-xs px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg transition-colors"
            >
              Save as PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto flex" ref={printRef}>
        {/* Sidebar */}
        <nav className="no-print w-56 shrink-0 py-6 px-4 sticky top-0 h-screen overflow-y-auto">
          <p className="text-slate-600 text-xs font-semibold uppercase tracking-wide mb-3">Sections</p>
          <div className="space-y-1">
            {ssp.sections.map(section => (
              <button
                key={section.id}
                onClick={() => {
                  setActiveSection(section.id)
                  document.getElementById(`section-${section.id}`)?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                  active === section.id
                    ? 'bg-slate-700 text-white'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </nav>

        {/* Content */}
        <div className="flex-1 py-8 px-8 print-content max-w-3xl">
          {/* Cover */}
          <div className="mb-10 pb-8 border-b border-slate-700">
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-wide mb-2">System Security Plan</p>
            <h1 className="text-3xl font-bold text-white mb-1">{ssp.company_name}</h1>
            <p className="text-slate-400 text-sm">
              NIST SP 800-171 Rev 2 · Prepared {new Date(ssp.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </p>
            {ssp.sprs_score !== null && (
              <p className="text-slate-500 text-sm mt-1">
                SPRS Score at time of generation: <span className="text-slate-300 font-medium">{ssp.sprs_score} / 110</span>
              </p>
            )}
          </div>

          {/* Sections */}
          <div className="space-y-10">
            {ssp.sections.map(section => (
              <div key={section.id} id={`section-${section.id}`}>
                <h2 className="text-lg font-semibold text-white mb-4 pb-2 border-b border-slate-800">
                  {section.title}
                </h2>
                <div className="section-content text-slate-300 text-sm leading-7 whitespace-pre-wrap">
                  {section.content}
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="mt-16 pt-6 border-t border-slate-800 text-slate-600 text-xs">
            <p>This SSP was generated by CMMCReady and should be reviewed by a qualified cybersecurity professional before submission. Generated {new Date(ssp.created_at).toLocaleDateString()}.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
