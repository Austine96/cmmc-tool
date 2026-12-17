export const dynamic = 'force-dynamic'

import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'
import { supabaseAdmin } from '@/lib/supabase-admin'
import SspViewer from './SspViewer'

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

export default async function SspPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login?next=/dashboard/ssp')

  const { data: profile } = await supabaseAdmin
    .from('profiles')
    .select('status, company_name')
    .eq('user_id', user.id)
    .maybeSingle()

  if (!profile || profile.status !== 'active') redirect('/pricing')

  const { data: ssp } = await supabaseAdmin
    .from('ssps')
    .select('id, company_name, sections, sprs_score, risk_level, created_at')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()

  return (
    <SspViewer
      ssp={ssp as Ssp | null}
      hasCompanyInfo={!!profile.company_name}
    />
  )
}
