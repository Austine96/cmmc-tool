import { NextRequest, NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@/lib/supabase-server'
import { supabaseAdmin } from '@/lib/supabase-admin'

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! })

const CUI_LABELS: Record<string, string> = {
  technical_data: 'Technical Data & Engineering Drawings',
  contracts: 'Contract & Procurement Information',
  export_controlled: 'Export Controlled Information (EAR/ITAR)',
  research: 'Research & Development Data',
  personnel: 'Personnel & HR Information',
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('company_name, cui_types, employee_count, it_environment, plan')
      .eq('user_id', user.id)
      .maybeSingle()

    if (!profile?.company_name) {
      return NextResponse.json({ error: 'Company setup required', needsOnboarding: true }, { status: 400 })
    }

    const { data: assessment } = await supabaseAdmin
      .from('assessments')
      .select('sprs_score, risk_level, practices_at_risk, answers, created_at')
      .eq('email', user.email)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()

    const cuiTypeLabels = (profile.cui_types as string[] ?? [])
      .map((t: string) => CUI_LABELS[t] ?? t)
      .join(', ')

    const itLabel =
      profile.it_environment === 'cloud' ? 'Cloud-based (Microsoft 365 / Google Workspace / AWS)' :
      profile.it_environment === 'onprem' ? 'On-premises servers' : 'Hybrid (cloud + on-premises)'

    const assessmentContext = assessment
      ? `Current SPRS score: ${assessment.sprs_score}/110. Risk level: ${assessment.risk_level}. Practices with gaps: ${assessment.practices_at_risk}.`
      : 'No assessment completed yet — assume all controls need documentation.'

    const prompt = `You are a CMMC/NIST 800-171 compliance expert writing a System Security Plan (SSP) for a small defense contractor.

COMPANY INFO:
- Company: ${profile.company_name}
- Size: ${profile.employee_count}
- IT Environment: ${itLabel}
- CUI Types Handled: ${cuiTypeLabels || 'General CUI'}
- CMMC Level: ${profile.plan?.startsWith('level2') ? 'Level 2 (NIST 800-171, 110 practices)' : 'Level 1 (FAR 52.204-21, 17 practices)'}

ASSESSMENT STATUS:
${assessmentContext}

Generate a complete SSP with these exact sections. For each section, write 2-4 paragraphs of professional, specific prose tailored to this company's size, IT environment, and CUI types. Do NOT use generic filler. Write as if this is a real SSP being reviewed by a C3PAO auditor.

Return ONLY valid JSON in this exact format, no markdown, no code fences:
{
  "sections": [
    {
      "id": "overview",
      "title": "1. System Overview",
      "content": "..."
    },
    {
      "id": "environment",
      "title": "2. System Environment & Boundaries",
      "content": "..."
    },
    {
      "id": "data",
      "title": "3. CUI Data Categories & Handling",
      "content": "..."
    },
    {
      "id": "access_control",
      "title": "4. Access Control",
      "content": "..."
    },
    {
      "id": "identification",
      "title": "5. Identification & Authentication",
      "content": "..."
    },
    {
      "id": "config",
      "title": "6. Configuration Management",
      "content": "..."
    },
    {
      "id": "incident",
      "title": "7. Incident Response",
      "content": "..."
    },
    {
      "id": "media",
      "title": "8. Media Protection",
      "content": "..."
    },
    {
      "id": "physical",
      "title": "9. Physical Protection",
      "content": "..."
    },
    {
      "id": "personnel",
      "title": "10. Personnel Security",
      "content": "..."
    },
    {
      "id": "comms",
      "title": "11. System & Communications Protection",
      "content": "..."
    },
    {
      "id": "integrity",
      "title": "12. System & Information Integrity",
      "content": "..."
    }
  ]
}`

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 4096,
      messages: [{ role: 'user', content: prompt }],
    })

    const raw = message.content[0].type === 'text' ? message.content[0].text : ''
    const parsed = JSON.parse(raw)

    const { data: ssp, error: insertError } = await supabaseAdmin
      .from('ssps')
      .insert({
        user_id: user.id,
        email: user.email,
        company_name: profile.company_name,
        sections: parsed.sections,
        sprs_score: assessment?.sprs_score ?? null,
        risk_level: assessment?.risk_level ?? null,
      })
      .select('id')
      .single()

    if (insertError) throw insertError

    return NextResponse.json({ id: ssp.id })
  } catch (err) {
    console.error('SSP generation error:', err)
    return NextResponse.json({ error: 'Failed to generate SSP' }, { status: 500 })
  }
}
