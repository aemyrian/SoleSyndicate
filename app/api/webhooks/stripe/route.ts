import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '../../../../lib/stripe'

export async function POST(request: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ error: 'Stripe is not configured' }, { status: 500 })
  }

  const body = await request.text()
  const signature = request.headers.get('stripe-signature')

  try {
    const event = stripe.webhooks.constructEvent(body, signature!, process.env.STRIPE_WEBHOOK_SECRET!)
    
    console.log('Webhook received:', event.type)
    
    // For now, just log all events
    switch (event.type) {
      case 'checkout.session.completed':
        console.log('Payment completed:', event.data.object)
        break
      case 'invoice.payment_succeeded':
        console.log('Subscription payment succeeded:', event.data.object)
        break
      case 'invoice.payment_failed':
        console.log('Subscription payment failed:', event.data.object)
        break
      default:
        console.log(`Unhandled event type: ${event.type}`)
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 })
  }
} 