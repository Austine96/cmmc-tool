export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import { domains, totalPoints } from '@/lib/practices'
import AssessmentFlow from './AssessmentFlow'

export default async function FullAssessmentPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?next=/dashboard/full-assessment')

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('status, plan')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!profile || profile.status !== 'active') redirect('/pricing')

  const { data: responses } = await supabaseAdmin
    .from('practice_responses')
    .select('practice_id, status, evidence_url, notes')
    .eq('user_id', user.id)

  type Status = 'yes' | 'partial' | 'no' | 'na'
  const initialResponses: Record<string, { status: Status; evidenceUrl: string | null; notes: string | null }> = {}
  for (const r of responses ?? []) {
    initialResponses[r.practice_id] = {
      status: r.status as Status,
      evidenceUrl: r.evidence_url,
      notes: r.notes,
    }
  }

  return (
    <AssessmentFlow
      domains={domains}
      totalPoints={totalPoints}
      initialResponses={initialResponses}
      userId={user.id}
    />
  )
}
