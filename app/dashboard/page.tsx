export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'

const PLAN_LABELS: Record<string, string> = {
  level1_monthly: 'Level 1 — Monthly',
  level1_annual: 'Level 1 — Annual',
  level2_monthly: 'Level 2 — Monthly',
  level2_annual: 'Level 2 — Annual',
}

const RISK_CONFIG = {
  critical: {
    color: 'text-red-400',
    bar: 'bg-red-500',
    label: 'Critical Risk',
    meaning: 'Your score is severely below the minimum threshold. A DoD contract review would likely result in immediate action — including contract suspension or loss.',
  },
  high: {
    color: 'text-orange-400',
    bar: 'bg-orange-500',
    label: 'High Risk',
    meaning: 'Your score falls well below the DoD threshold. Auditors and C3PAOs will flag multiple gaps. You are not eligible for CMMC certification at this stage.',
  },
  medium: {
    color: 'text-yellow-400',
    bar: 'bg-yellow-500',
    label: 'Medium Risk',
    meaning: 'You have gaps that need to be closed before your next contract review. You are not yet eligible for C3PAO certification, but you are closer than most.',
  },
  low: {
    color: 'text-green-400',
    bar: 'bg-green-500',
    label: 'Low Risk',
    meaning: 'You are close to full compliance. Close your remaining gaps, generate your documentation, and you will be ready to schedule a C3PAO audit.',
  },
}

interface Profile {
  plan: string
  status: string
  stripe_subscription_id: string
  company_name: string | null
}

interface Assessment {
  sprs_score: number
  risk_level: string
  practices_at_risk: number
  created_at: string
}

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login?next=/dashboard')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('plan, status, stripe_subscription_id, company_name')
    .eq('user_id', user.id)
    .maybeSingle()

  const typedProfile = profile as Profile | null

  if (!typedProfile || typedProfile.status !== 'active') {
    redirect('/pricing')
  }

  const needsOnboarding = !typedProfile.company_name

  const { data: lastAssessment } = await supabase
    .from('assessments')
    .select('sprs_score, risk_level, practices_at_risk, created_at')
    .eq('email', user.email)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  const assessment = lastAssessment as Assessment | null

  const planLabel = PLAN_LABELS[typedProfile.plan] ?? typedProfile.plan
  const isLevel2 = typedProfile.plan.startsWith('level2')

  const tools = [
    { name: 'Full CMMC Assessment', description: 'All 110 NIST 800-171 practices — answer each one, get remediation guidance, and upload evidence.', href: '/dashboard/full-assessment', cta: 'Start assessment' },
    { name: 'System Security Plan (SSP)', description: 'Your AI-generated SSP based on your assessment gaps.', href: '/dashboard/ssp', cta: 'Open SSP' },
    { name: 'POA&M', description: 'Plan of Action & Milestones for every gap found.', level2Only: true },
    { name: 'Policy Documents', description: 'All 14 required NIST 800-171 policies, pre-drafted.' },
  ]

  const riskConfig = assessment
    ? RISK_CONFIG[assessment.risk_level as keyof typeof RISK_CONFIG] ?? RISK_CONFIG.high
    : null

  const maxScore = 110
  const scorePercent = assessment ? Math.max(0, Math.min(100, (assessment.sprs_score / maxScore) * 100)) : 0
  const pointsAway = assessment ? maxScore - assessment.sprs_score : 0

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm mt-0.5">{user.email}</p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
            {planLabel}
          </span>
        </div>

        {/* Setup prompt */}
        {needsOnboarding && (
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 flex items-center justify-between gap-4">
            <div>
              <p className="text-amber-400 font-semibold text-sm">Complete your setup</p>
              <p className="text-slate-400 text-sm mt-0.5">
                Add your company details so we can generate your compliance documents.
              </p>
            </div>
            <a
              href="/onboarding"
              className="shrink-0 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-semibold rounded-xl transition-colors"
            >
              Set up now
            </a>
          </div>
        )}

        {/* Assessment summary */}
        {assessment && riskConfig ? (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-semibold text-slate-200">Estimated SPRS Score</h2>
                <p className="text-slate-500 text-xs mt-0.5">
                  Last assessed {new Date(assessment.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                assessment.risk_level === 'critical' ? 'bg-red-500/10 text-red-400 border-red-500/30' :
                assessment.risk_level === 'high' ? 'bg-orange-500/10 text-orange-400 border-orange-500/30' :
                assessment.risk_level === 'medium' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30' :
                'bg-green-500/10 text-green-400 border-green-500/30'
              }`}>
                {riskConfig.label}
              </span>
            </div>

            {/* Score bar */}
            <div>
              <div className="flex items-end justify-between mb-2">
                <span className="text-5xl font-bold text-white">{assessment.sprs_score}</span>
                <span className="text-slate-500 text-sm mb-1">out of 110</span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-2.5">
                <div
                  className={`h-2.5 rounded-full transition-all ${riskConfig.bar}`}
                  style={{ width: `${scorePercent}%` }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                <span className="text-slate-600 text-xs">0</span>
                <span className="text-slate-500 text-xs font-medium">
                  {pointsAway > 0 ? `${pointsAway} points to reach 110` : 'Maximum score reached'}
                </span>
                <span className="text-slate-600 text-xs">110</span>
              </div>
            </div>

            {/* What this means */}
            <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-700/50">
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wide mb-1.5">What this means</p>
              <p className="text-slate-300 text-sm leading-relaxed">{riskConfig.meaning}</p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-900 rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{assessment.practices_at_risk}</p>
                <p className="text-slate-400 text-sm mt-0.5">Gaps to close</p>
                <p className="text-slate-600 text-xs mt-1">
                  {assessment.practices_at_risk === 0
                    ? 'All practices met'
                    : `${assessment.practices_at_risk} practice${assessment.practices_at_risk !== 1 ? 's' : ''} not fully implemented`}
                </p>
              </div>
              <div className="bg-slate-900 rounded-xl p-4">
                <p className="text-2xl font-bold text-white">{pointsAway}</p>
                <p className="text-slate-400 text-sm mt-0.5">Points needed</p>
                <p className="text-slate-600 text-xs mt-1">
                  {pointsAway === 0 ? 'Ready for C3PAO audit' : 'To reach a perfect estimated SPRS score'}
                </p>
              </div>
            </div>

            {/* Next steps */}
            <div>
              <p className="text-slate-400 text-xs font-semibold uppercase tracking-wide mb-3">Recommended next steps</p>
              <div className="space-y-2">
                {[
                  assessment.practices_at_risk > 0 && { step: '1', text: 'Generate your System Security Plan — it documents every gap and your remediation timeline.' },
                  assessment.practices_at_risk > 0 && isLevel2 && { step: '2', text: 'Create your POA&M — required by the DoD to show you have a plan to close every open gap.' },
                  { step: assessment.practices_at_risk > 0 ? (isLevel2 ? '3' : '2') : '1', text: 'Download your policy documents — all 14 control-family policies pre-filled for your organization.' },
                ].filter(Boolean).map((item: { step: string; text: string } | false, i) => item && (
                  <div key={i} className="flex gap-3 items-start">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold flex items-center justify-center mt-0.5">
                      {item.step}
                    </span>
                    <p className="text-slate-400 text-sm">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-200 mb-2">No assessment yet</h2>
            <p className="text-slate-400 text-sm mb-4">
              Run your CMMC gap assessment to see your estimated SPRS score, understand your risk level, and get a step-by-step remediation plan.
            </p>
            <a
              href="/assessment"
              className="inline-block px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl text-sm transition-colors"
            >
              Start assessment
            </a>
          </div>
        )}

        {/* Compliance tools */}
        <div>
          <h2 className="font-semibold text-slate-200 mb-4">Your Compliance Tools</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {tools.map(tool => {
              if (tool.level2Only && !isLevel2) return null
              return (
                <div
                  key={tool.name}
                  className="bg-slate-800 border border-slate-700 rounded-2xl p-6"
                >
                  <h3 className="font-semibold text-white mb-1">{tool.name}</h3>
                  <p className="text-slate-400 text-sm mb-4">{tool.description}</p>
                  {tool.href ? (
                    <a
                      href={tool.href}
                      className="inline-block text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-black transition-colors"
                    >
                      {tool.cta}
                    </a>
                  ) : (
                    <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-slate-700 text-slate-400 border border-slate-600">
                      Coming soon
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}
