import { NextRequest, NextResponse } from 'next/server'
import { stripe, SUBSCRIPTION_PRICES } from '../../../../lib/stripe'

export async function POST(request: NextRequest) {
  try {
    if (!stripe) {
      return NextResponse.json(
        { error: 'Stripe is not configured' },
        { status: 500 }
      )
    }

    const { subscriptionTier, orderData } = await request.json()

    // Get the price ID for the selected subscription tier
    const priceId = SUBSCRIPTION_PRICES[subscriptionTier as keyof typeof SUBSCRIPTION_PRICES]
    
    if (!priceId) {
      console.error('Subscription price ID missing or invalid for tier:', subscriptionTier)
      return NextResponse.json({ error: 'Subscription is not configured. Please contact support.' }, { status: 500 })
    }

    // Create Stripe checkout session for subscription
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${request.headers.get('origin')}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/payment-cancelled`,
      metadata: {
        subscriptionTier,
        orderId: Date.now().toString(), // Use timestamp as order ID
      },
    })

    return NextResponse.json({ sessionId: session.id, url: session.url })
  } catch (error: any) {
    const message = error?.message || 'Unknown error'
    const type = error?.type || 'Error'
    const stripeMessage = error?.raw?.message || error?.raw?.message
    console.error('Error creating subscription session:', { type, message, stripeMessage })
    return NextResponse.json({ error: 'Failed to create subscription session' }, { status: 500 })
  }
} 