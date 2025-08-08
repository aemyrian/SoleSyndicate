import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
export const dynamic = 'force-dynamic'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const sessionId = searchParams.get('session_id')

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 })
    }

    // Retrieve the session from Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    
    // Check if this is a subscription payment by looking at the mode
    const isSubscription = session.mode === 'subscription'
    
    return NextResponse.json({ isSubscription })
  } catch (error) {
    console.error('Error checking session type:', error)
    return NextResponse.json({ error: 'Failed to check session type' }, { status: 500 })
  }
} 