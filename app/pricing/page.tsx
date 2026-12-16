'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase'

const L1_MONTHLY = process.env.NEXT_PUBLIC_STRIPE_PRICE_L1_MONTHLY!
const L1_ANNUAL = process.env.NEXT_PUBLIC_STRIPE_PRICE_L1_ANNUAL!
const L2_MONTHLY = process.env.NEXT_PUBLIC_STRIPE_PRICE_L2_MONTHLY!
const L2_ANNUAL = process.env.NEXT_PUBLIC_STRIPE_PRICE_L2_ANNUAL!

export default function PricingPage() {
  const router = useRouter()
  const [billing, setBilling] = useState<'monthly' | 'annual'>('monthly')
  const [loading, setLoading] = useState<string | null>(null)

  async function handleCheckout(priceId: string) {
    setLoading(priceId)

    const supabase = createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      router.push(`/login?next=/pricing`)
      return
    }

    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ priceId, userId: user.id, email: user.email }),
      })

      const { url, error } = await res.json()

      if (error || !url) {
        console.error('Checkout error:', error)
        setLoading(null)
        return
      }

      window.location.href = url
    } catch (err) {
      console.error(err)
      setLoading(null)
    }
  }

  const plans = [
    {
      name: 'Level 1',
      subtitle: 'FCI Protection',
      monthlyPrice: '$49',
      annualPrice: '$399',
      annualNote: 'Save $189/yr',
      priceIdMonthly: L1_MONTHLY,
      priceIdAnnual: L1_ANNUAL,
      features: [
        'Full CMMC Level 1 gap assessment',
        'AI-generated System Security Plan (SSP)',
        'Level 1 self-attestation package',
        '17 practice remediation guides',
        'Evidence collection templates',
        'Email support',
      ],
    },
    {
      name: 'Level 2',
      subtitle: 'CUI Protection',
      monthlyPrice: '$299',
      annualPrice: '$2,499',
      annualNote: 'Save $1,089/yr',
      priceIdMonthly: L2_MONTHLY,
      priceIdAnnual: L2_ANNUAL,
      highlight: true,
      features: [
        'Everything in Level 1',
        'Full CMMC Level 2 gap assessment (110 practices)',
        'AI-generated SSP + POA&M',
        'All 14 required NIST 800-171 policies',
        'C3PAO audit preparation guide',
        'Priority support',
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900 py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-white mb-3">Simple, transparent pricing</h1>
          <p className="text-slate-400 text-sm mb-8">
            Everything you need to get CMMC compliant — no consultants, no surprises.
          </p>

          <div className="inline-flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-xl p-1">
            <button
              onClick={() => setBilling('monthly')}
              className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                billing === 'monthly' ? 'bg-amber-500 text-black' : 'text-slate-300 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBilling('annual')}
              className={`px-5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                billing === 'annual' ? 'bg-amber-500 text-black' : 'text-slate-300 hover:text-white'
              }`}
            >
              Annual
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {plans.map(plan => {
            const priceId = billing === 'monthly' ? plan.priceIdMonthly : plan.priceIdAnnual
            const isLoading = loading === priceId

            return (
              <div
                key={plan.name}
                className={`bg-slate-800 border rounded-2xl p-8 flex flex-col ${
                  plan.highlight
                    ? 'border-amber-500 ring-1 ring-amber-500/30'
                    : 'border-slate-700'
                }`}
              >
                {plan.highlight && (
                  <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-full px-3 py-1 self-start mb-4">
                    Most popular
                  </span>
                )}

                <div className="mb-6">
                  <h2 className="text-xl font-bold text-white">{plan.name}</h2>
                  <p className="text-slate-400 text-sm">{plan.subtitle}</p>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-bold text-white">
                    {billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                  </span>
                  <span className="text-slate-400 text-sm ml-1">
                    {billing === 'monthly' ? '/mo' : '/yr'}
                  </span>
                  {billing === 'annual' && (
                    <p className="text-amber-400 text-xs mt-1">{plan.annualNote}</p>
                  )}
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <svg
                        className="w-4 h-4 text-amber-500 mt-0.5 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleCheckout(priceId)}
                  disabled={isLoading}
                  className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-xl transition-colors disabled:opacity-60 text-sm"
                >
                  {isLoading ? 'Redirecting...' : 'Get started'}
                </button>
              </div>
            )
          })}
        </div>

        <p className="text-center text-slate-500 text-xs mt-8">
          Cancel anytime. No contracts. Payments processed securely by Stripe.
        </p>
      </div>
    </div>
  )
}
