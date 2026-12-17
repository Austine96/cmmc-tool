'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

const CUI_OPTIONS = [
  { id: 'technical_data', label: 'Technical Data & Engineering Drawings', desc: 'CAD files, specs, blueprints' },
  { id: 'contracts', label: 'Contract & Procurement Information', desc: 'SOWs, pricing, bid documents' },
  { id: 'export_controlled', label: 'Export Controlled Information', desc: 'EAR / ITAR regulated data' },
  { id: 'research', label: 'Research & Development Data', desc: 'Test results, prototypes, formulas' },
  { id: 'personnel', label: 'Personnel & HR Information', desc: 'Employee clearances, background checks' },
]

const EMPLOYEE_OPTIONS = [
  '1–10 employees',
  '11–25 employees',
  '26–50 employees',
  '51–100 employees',
  '100+ employees',
]

const IT_OPTIONS = [
  { id: 'cloud', label: 'Cloud-first', desc: 'Microsoft 365, Google Workspace, AWS' },
  { id: 'onprem', label: 'On-premises servers', desc: 'Physical or virtual servers you manage' },
  { id: 'hybrid', label: 'Hybrid', desc: 'Mix of cloud services and on-site servers' },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [companyName, setCompanyName] = useState('')
  const [cuiTypes, setCuiTypes] = useState<string[]>([])
  const [employeeCount, setEmployeeCount] = useState('')
  const [itEnvironment, setItEnvironment] = useState('')

  function toggleCui(id: string) {
    setCuiTypes(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  async function handleSubmit() {
    if (!companyName || cuiTypes.length === 0 || !employeeCount || !itEnvironment) {
      setError('Please complete all fields.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const supabase = createClient()
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const res = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          companyName,
          cuiTypes,
          employeeCount,
          itEnvironment,
        }),
      })

      if (!res.ok) throw new Error('Failed to save')
      router.push('/dashboard')
    } catch {
      setError('Something went wrong. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-xl">

        {/* Header */}
        <div className="mb-8">
          <span className="text-amber-400 font-bold text-lg">CMMCReady</span>
          <div className="flex items-center gap-2 mt-6 mb-2">
            {[1, 2, 3].map(n => (
              <div
                key={n}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  n <= step ? 'bg-amber-500' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
          <p className="text-slate-500 text-xs">Step {step} of 3</p>
        </div>

        {/* Step 1 — Company name */}
        {step === 1 && (
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">What&apos;s your company name?</h1>
            <p className="text-slate-400 text-sm mb-8">
              This appears throughout your compliance documents.
            </p>
            <input
              type="text"
              value={companyName}
              onChange={e => setCompanyName(e.target.value)}
              placeholder="Acme Defense LLC"
              autoFocus
              className="w-full px-4 py-3.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500/50"
            />
            <button
              onClick={() => companyName.trim() && setStep(2)}
              disabled={!companyName.trim()}
              className="mt-6 w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-40 text-sm"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2 — CUI types */}
        {step === 2 && (
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">What type of controlled data do you handle?</h1>
            <p className="text-slate-400 text-sm mb-6">
              Select all that apply. This determines which security narratives we generate.
            </p>
            <div className="space-y-3">
              {CUI_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => toggleCui(opt.id)}
                  className={`w-full text-left px-4 py-4 rounded-xl border transition-colors ${
                    cuiTypes.includes(opt.id)
                      ? 'bg-amber-500/10 border-amber-500/60 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                      cuiTypes.includes(opt.id) ? 'bg-amber-500 border-amber-500' : 'border-slate-500'
                    }`}>
                      {cuiTypes.includes(opt.id) && (
                        <svg className="w-2.5 h-2.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{opt.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl transition-colors text-sm"
              >
                Back
              </button>
              <button
                onClick={() => cuiTypes.length > 0 && setStep(3)}
                disabled={cuiTypes.length === 0}
                className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-40 text-sm"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3 — Size + IT env */}
        {step === 3 && (
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Tell us about your environment</h1>
            <p className="text-slate-400 text-sm mb-6">
              Used to calibrate your security plan to your actual setup.
            </p>

            <p className="text-slate-300 text-sm font-medium mb-3">Company size</p>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {EMPLOYEE_OPTIONS.map(opt => (
                <button
                  key={opt}
                  onClick={() => setEmployeeCount(opt)}
                  className={`py-3 px-4 rounded-xl border text-sm font-medium transition-colors ${
                    employeeCount === opt
                      ? 'bg-amber-500/10 border-amber-500/60 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <p className="text-slate-300 text-sm font-medium mb-3">IT environment</p>
            <div className="space-y-2 mb-6">
              {IT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setItEnvironment(opt.id)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors ${
                    itEnvironment === opt.id
                      ? 'bg-amber-500/10 border-amber-500/60 text-white'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <p className="text-sm font-medium">{opt.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>

            {error && <p className="text-red-400 text-sm mb-4">{error}</p>}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-xl transition-colors text-sm"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading || !employeeCount || !itEnvironment}
                className="flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-40 text-sm"
              >
                {loading ? 'Saving...' : 'Go to dashboard'}
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
