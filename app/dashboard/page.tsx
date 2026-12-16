export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'

const PLAN_LABELS: Record<string, string> = {
  level1_monthly: 'Level 1 — Monthly',
  level1_annual: 'Level 1 — Annual',
  level2_monthly: 'Level 2 — Monthly',
  level2_annual: 'Level 2 — Annual',
}

interface Profile {
  plan: string
  status: string
  stripe_subscription_id: string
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
    .select('plan, status, stripe_subscription_id')
    .eq('user_id', user.id)
    .maybeSingle()

  const typedProfile = profile as Profile | null

  if (!typedProfile || typedProfile.status !== 'active') {
    redirect('/pricing')
  }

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
    { name: 'System Security Plan (SSP)', description: 'Your AI-generated SSP based on your assessment gaps.' },
    { name: 'POA&M', description: 'Plan of Action & Milestones for every gap found.', level2Only: true },
    { name: 'Policy Documents', description: 'All 14 required NIST 800-171 policies, pre-drafted.' },
    { name: 'Evidence Tracker', description: 'Track artifacts and screenshots for each control.' },
  ]

  return (
    <div className="min-h-screen bg-slate-900 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">Dashboard</h1>
            <p className="text-slate-400 text-sm mt-0.5">{user.email}</p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
            {planLabel}
          </span>
        </div>

        {assessment ? (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-200 mb-4">Last Assessment Summary</h2>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-900 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-white">{assessment.sprs_score}</p>
                <p className="text-slate-500 text-xs mt-1">SPRS Score</p>
              </div>
              <div className="bg-slate-900 rounded-xl p-4 text-center">
                <p
                  className={`text-3xl font-bold capitalize ${
                    assessment.risk_level === 'critical'
                      ? 'text-red-400'
                      : assessment.risk_level === 'high'
                      ? 'text-orange-400'
                      : assessment.risk_level === 'medium'
                      ? 'text-yellow-400'
                      : 'text-green-400'
                  }`}
                >
                  {assessment.risk_level}
                </p>
                <p className="text-slate-500 text-xs mt-1">Risk Level</p>
              </div>
              <div className="bg-slate-900 rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-white">{assessment.practices_at_risk}</p>
                <p className="text-slate-500 text-xs mt-1">Gaps Found</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">
            <h2 className="font-semibold text-slate-200 mb-2">No assessment yet</h2>
            <p className="text-slate-400 text-sm mb-4">
              Run your CMMC gap assessment to populate your score and start generating documents.
            </p>
            <a
              href="/assessment"
              className="inline-block px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl text-sm transition-colors"
            >
              Start assessment
            </a>
          </div>
        )}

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
                  <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full bg-slate-700 text-slate-400 border border-slate-600">
                    Coming soon — generating your documents
                  </span>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}
