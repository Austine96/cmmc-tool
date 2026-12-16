import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const { error } = await supabase.from('assessments').insert({
      email: body.email ?? null,
      sprs_score: body.sprs_score,
      risk_level: body.risk_level,
      practices_at_risk: body.practices_at_risk,
      answers: body.answers,
    })

    if (error) {
      console.error('Supabase insert error:', error)
      return NextResponse.json({ error: 'Failed to save' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Save assessment error:', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
