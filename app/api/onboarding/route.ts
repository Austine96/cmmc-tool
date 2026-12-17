import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase-admin'

export async function POST(req: NextRequest) {
  try {
    const { userId, companyName, cuiTypes, employeeCount, itEnvironment } = await req.json()

    if (!userId || !companyName || !cuiTypes || !employeeCount || !itEnvironment) {
      return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
    }

    const supabase = createAdminClient()

    const { error } = await supabase
      .from('profiles')
      .upsert({
        user_id: userId,
        company_name: companyName,
        cui_types: cuiTypes,
        employee_count: employeeCount,
        it_environment: itEnvironment,
      }, { onConflict: 'user_id' })

    if (error) throw error

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Onboarding error:', err)
    return NextResponse.json({ error: 'Failed to save' }, { status: 500 })
  }
}
