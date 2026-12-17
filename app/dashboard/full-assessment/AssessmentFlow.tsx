'use client'

import { useState, useCallback, useRef } from 'react'
import { createClient } from '@/lib/supabase'
import type { Domain, Practice } from '@/lib/practices'

type Status = 'yes' | 'partial' | 'no' | 'na'

interface Response {
  status: Status
  evidenceUrl: string | null
  notes: string | null
}

interface Props {
  domains: Domain[]
  totalPoints: number
  initialResponses: Record<string, Response>
  userId: string
}

const STATUS_CONFIG: Record<Status, { label: string; color: string; bg: string; border: string }> = {
  yes:     { label: 'Yes',     color: 'text-green-400',  bg: 'bg-green-500/10',  border: 'border-green-500/40' },
  partial: { label: 'Partial', color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/40' },
  no:      { label: 'No',      color: 'text-red-400',    bg: 'bg-red-500/10',    border: 'border-red-500/40' },
  na:      { label: 'N/A',     color: 'text-slate-400',  bg: 'bg-slate-700/40',  border: 'border-slate-600/40' },
}

export default function AssessmentFlow({ domains, totalPoints, initialResponses, userId }: Props) {
  const [responses, setResponses] = useState<Record<string, Response>>(initialResponses)
  const [openDomain, setOpenDomain] = useState<string | null>(domains[0]?.code ?? null)
  const [saving, setSaving] = useState<Record<string, boolean>>({})
  const [uploadingPractice, setUploadingPractice] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const uploadTargetRef = useRef<string | null>(null)

  const answered = Object.keys(responses).length
  const pointsEarned = Object.entries(responses).reduce((sum, [id, r]) => {
    if (r.status === 'na') return sum
    const practice = domains.flatMap(d => d.practices).find(p => p.id === id)
    if (!practice) return sum
    if (r.status === 'yes') return sum + practice.pointValue
    if (r.status === 'partial') return sum + practice.pointValue * 0.5
    return sum
  }, 0)
  const estimatedScore = Math.round(pointsEarned)
  const progressPct = Math.round((answered / 110) * 100)

  const save = useCallback(async (practiceId: string, status: Status, evidenceUrl?: string | null) => {
    setSaving(s => ({ ...s, [practiceId]: true }))
    try {
      await fetch('/api/practice-response', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ practiceId, status, evidenceUrl: evidenceUrl ?? null }),
      })
    } finally {
      setSaving(s => ({ ...s, [practiceId]: false }))
    }
  }, [])

  function handleStatus(practice: Practice, status: Status) {
    const existing = responses[practice.id]
    const updated: Response = {
      status,
      evidenceUrl: existing?.evidenceUrl ?? null,
      notes: existing?.notes ?? null,
    }
    setResponses(r => ({ ...r, [practice.id]: updated }))
    save(practice.id, status, updated.evidenceUrl)
  }

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    const practiceId = uploadTargetRef.current
    if (!file || !practiceId) return

    setUploadingPractice(practiceId)
    try {
      const supabase = createClient()
      const ext = file.name.split('.').pop()
      const path = `${userId}/${practiceId}/evidence.${ext}`

      const { error: uploadError } = await supabase.storage
        .from('evidence')
        .upload(path, file, { upsert: true })

      if (uploadError) throw uploadError

      // Store the storage path, not a public URL — we generate signed URLs on demand
      const evidenceUrl = path

      const existing = responses[practiceId]
      const updated: Response = {
        status: existing?.status ?? 'yes',
        evidenceUrl,
        notes: existing?.notes ?? null,
      }
      setResponses(r => ({ ...r, [practiceId]: updated }))
      await save(practiceId, updated.status, evidenceUrl)
    } catch (err) {
      console.error('Upload failed:', err)
    } finally {
      setUploadingPractice(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  function triggerUpload(practiceId: string) {
    uploadTargetRef.current = practiceId
    fileInputRef.current?.click()
  }

  return (
    <div className="min-h-screen bg-slate-900">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*,.pdf"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Header */}
      <div className="border-b border-slate-800 px-4 py-4 sticky top-0 bg-slate-900/95 backdrop-blur z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-4">
              <a href="/dashboard" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                ← Dashboard
              </a>
              <div>
                <span className="text-white font-semibold text-sm">Full CMMC Assessment</span>
                <span className="text-slate-500 text-xs ml-2">110 practices · NIST SP 800-171 Rev 2</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-white font-bold text-lg leading-none">{estimatedScore} <span className="text-slate-500 font-normal text-sm">/ {totalPoints}</span></p>
              <p className="text-slate-500 text-xs mt-0.5">Estimated SPRS score</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-slate-800 rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full bg-amber-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-slate-500 text-xs shrink-0">{answered}/110 answered</span>
          </div>
        </div>
      </div>

      {/* Domain list */}
      <div className="max-w-4xl mx-auto px-4 py-6 space-y-2">
        {domains.map(domain => {
          const domainPractices = domain.practices
          const domainAnswered = domainPractices.filter(p => responses[p.id]).length
          const domainComplete = domainAnswered === domainPractices.length
          const isOpen = openDomain === domain.code

          return (
            <div key={domain.code} className="bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden">
              {/* Domain header */}
              <button
                onClick={() => setOpenDomain(isOpen ? null : domain.code)}
                className="w-full flex items-center justify-between px-5 py-4 hover:bg-slate-750 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-500 bg-slate-900 px-2 py-0.5 rounded-md">{domain.code}</span>
                  <span className="text-white font-semibold text-sm">{domain.name}</span>
                  {domainComplete && (
                    <span className="text-xs text-green-400 bg-green-500/10 border border-green-500/30 px-2 py-0.5 rounded-full">
                      Complete
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-slate-500 text-xs">{domainAnswered}/{domainPractices.length}</span>
                  <svg
                    className={`w-4 h-4 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </button>

              {/* Practices */}
              {isOpen && (
                <div className="border-t border-slate-700 divide-y divide-slate-700/50">
                  {domainPractices.map(practice => {
                    const response = responses[practice.id]
                    const status = response?.status as Status | undefined

                    return (
                      <div key={practice.id} className="px-5 py-4">
                        {/* Practice header */}
                        <div className="flex items-start gap-3 mb-3">
                          <span className="shrink-0 text-xs font-bold text-amber-500/70 bg-amber-500/10 px-2 py-0.5 rounded-md mt-0.5">
                            {practice.id}
                          </span>
                          <div className="flex-1 min-w-0">
                            <p className="text-slate-200 text-sm font-medium">{practice.title}</p>
                            <p className="text-slate-500 text-xs mt-0.5 leading-relaxed">{practice.requirement}</p>
                          </div>
                          {saving[practice.id] && (
                            <svg className="shrink-0 w-3 h-3 text-slate-600 animate-spin mt-1" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                          )}
                        </div>

                        {/* Answer buttons */}
                        <div className="flex gap-2 mb-3">
                          {(['yes', 'partial', 'no', 'na'] as Status[]).map(s => {
                            const cfg = STATUS_CONFIG[s]
                            const isActive = status === s
                            return (
                              <button
                                key={s}
                                onClick={() => handleStatus(practice, s)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                                  isActive
                                    ? `${cfg.bg} ${cfg.border} ${cfg.color}`
                                    : 'bg-transparent border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300'
                                }`}
                              >
                                {cfg.label}
                              </button>
                            )
                          })}
                        </div>

                        {/* Conditional expanded content */}
                        {(status === 'yes' || status === 'partial') && (
                          <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/50 space-y-3">
                            <div>
                              <p className="text-green-400 text-xs font-semibold uppercase tracking-wide mb-2">
                                How to document this
                              </p>
                              <ul className="space-y-1">
                                {practice.evidenceInstructions.map((inst, i) => (
                                  <li key={i} className="flex items-start gap-2 text-slate-400 text-xs">
                                    <span className="shrink-0 text-green-500 mt-0.5">•</span>
                                    {inst}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Optional upload */}
                            <div className="pt-2 border-t border-slate-700/50">
                              {response?.evidenceUrl ? (
                                <div className="flex items-center gap-2">
                                  <svg className="w-4 h-4 text-green-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  <button
                                    onClick={async () => {
                                      const supabase = createClient()
                                      const { data } = await supabase.storage
                                        .from('evidence')
                                        .createSignedUrl(response.evidenceUrl!, 60)
                                      if (data?.signedUrl) window.open(data.signedUrl, '_blank')
                                    }}
                                    className="text-xs text-slate-400 hover:text-slate-200 underline underline-offset-2"
                                  >
                                    View evidence
                                  </button>
                                  <button
                                    onClick={() => triggerUpload(practice.id)}
                                    className="text-xs text-slate-600 hover:text-slate-400 transition-colors ml-1"
                                  >
                                    Replace
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => triggerUpload(practice.id)}
                                  disabled={uploadingPractice === practice.id}
                                  className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors disabled:opacity-50"
                                >
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
                                  </svg>
                                  {uploadingPractice === practice.id ? 'Uploading…' : 'Attach screenshot (optional)'}
                                </button>
                              )}
                            </div>
                          </div>
                        )}

                        {status === 'partial' && (
                          <div className="mt-2 bg-slate-900/60 rounded-xl p-4 border border-yellow-500/20 space-y-1">
                            <p className="text-yellow-400 text-xs font-semibold uppercase tracking-wide mb-2">
                              What still needs to be done
                            </p>
                            <ul className="space-y-1">
                              {practice.remediationSteps.map((step, i) => (
                                <li key={i} className="flex items-start gap-2 text-slate-400 text-xs">
                                  <span className="shrink-0 text-yellow-500 mt-0.5">→</span>
                                  {step}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {status === 'no' && (
                          <div className="bg-slate-900/60 rounded-xl p-4 border border-red-500/20 space-y-1">
                            <p className="text-red-400 text-xs font-semibold uppercase tracking-wide mb-2">
                              How to implement this
                            </p>
                            <ul className="space-y-1">
                              {practice.remediationSteps.map((step, i) => (
                                <li key={i} className="flex items-start gap-2 text-slate-400 text-xs">
                                  <span className="shrink-0 text-red-500 mt-0.5">→</span>
                                  {step}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Bottom summary bar */}
      <div className="sticky bottom-0 border-t border-slate-800 bg-slate-900/95 backdrop-blur px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <p className="text-slate-500 text-xs">
            Answers save automatically as you go. You can close and resume anytime.
          </p>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-white text-sm font-bold">{estimatedScore}/{totalPoints}</p>
              <p className="text-slate-600 text-xs">est. SPRS score</p>
            </div>
            <a
              href="/dashboard/ssp"
              className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-xs font-semibold rounded-xl transition-colors"
            >
              Generate SSP from results
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
