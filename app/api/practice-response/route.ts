import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { practiceId, status, evidenceUrl, notes } = await req.json()

    if (!practiceId || !status) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const { error } = await supabaseAdmin
      .from('practice_responses')
      .upsert({
        user_id: user.id,
        practice_id: practiceId,
        status,
        evidence_url: evidenceUrl ?? null,
        notes: notes ?? null,
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,practice_id' })

    if (error) throw error

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Practice response error:', err)
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 })
  }
}
