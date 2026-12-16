import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { supabaseAdmin } from '@/lib/supabase-admin'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

const PRICE_TO_PLAN: Record<string, string> = {
  [process.env.NEXT_PUBLIC_STRIPE_PRICE_L1_MONTHLY ?? '']: 'level1_monthly',
  [process.env.NEXT_PUBLIC_STRIPE_PRICE_L1_ANNUAL ?? '']: 'level1_annual',
  [process.env.NEXT_PUBLIC_STRIPE_PRICE_L2_MONTHLY ?? '']: 'level2_monthly',
  [process.env.NEXT_PUBLIC_STRIPE_PRICE_L2_ANNUAL ?? '']: 'level2_annual',
}

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature')

  if (!sig) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
  }

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (err) {
    console.error('Webhook signature verification failed:', err)
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session
      const userId = session.metadata?.userId
      const priceId = session.metadata?.priceId

      if (!userId || !priceId) {
        console.error('Missing metadata on checkout session', session.id)
        return NextResponse.json({ error: 'Missing metadata' }, { status: 400 })
      }

      const plan = PRICE_TO_PLAN[priceId] ?? 'unknown'

      const { error } = await supabaseAdmin.from('profiles').upsert(
        {
          user_id: userId,
          stripe_customer_id: session.customer as string,
          stripe_subscription_id: session.subscription as string,
          plan,
          status: 'active',
          updated_at: new Date().toISOString(),
        },
        { onConflict: 'user_id' }
      )

      if (error) {
        console.error('Supabase upsert error:', error)
        return NextResponse.json({ error: 'DB error' }, { status: 500 })
      }
    }

    if (event.type === 'customer.subscription.deleted') {
      const subscription = event.data.object as Stripe.Subscription
      const userId = subscription.metadata?.userId

      if (!userId) {
        console.error('Missing userId in subscription metadata', subscription.id)
        return NextResponse.json({ error: 'Missing userId' }, { status: 400 })
      }

      const { error } = await supabaseAdmin
        .from('profiles')
        .update({ status: 'canceled', updated_at: new Date().toISOString() })
        .eq('user_id', userId)

      if (error) {
        console.error('Supabase update error:', error)
        return NextResponse.json({ error: 'DB error' }, { status: 500 })
      }
    }

    return NextResponse.json({ received: true })
  } catch (err) {
    console.error('Webhook handler error:', err)
    return NextResponse.json({ error: 'Handler error' }, { status: 500 })
  }
}
