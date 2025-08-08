import { NextRequest, NextResponse } from 'next/server'
import { stripe, SUBSCRIPTION_PRICES } from '../../../../lib/stripe'

export async function POST(request: NextRequest) {
  try {
    if (!stripe) {
      return NextResponse.json({ error: 'Stripe is not configured' }, { status: 500 })
    }

    // Debug: Log the price IDs being used
    console.log('🔍 Using Live Mode Price IDs:', SUBSCRIPTION_PRICES)

    const { userData } = await request.json()

    // Calculate one-time total
    let oneTimeTotal = 0
    const lineItems: any[] = []

    // Add one-time services
    if (userData.selectedServices) {
      Object.entries(userData.selectedServices).forEach(([serviceId, quantity]) => {
        const servicePrices = {
          '3-ads': 5, '5-ads': 10, '7-ads': 15, '9-ads': 20,
          '11-ads': 25, '13-ads': 30, '15-ads': 35,
          'picture-desc-bundle': 25, 'written-ads-only': 15, 'premium-bundle': 50,
        }
        const price = servicePrices[serviceId as keyof typeof servicePrices] || 0
        if (price > 0) {
          oneTimeTotal += price * (quantity as number)
          lineItems.push({
            price_data: {
              currency: 'usd',
              product_data: {
                name: serviceId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
              },
              unit_amount: price * 100, // Convert to cents
            },
            quantity: quantity as number,
          })
        }
      })
    }
    
    // Add tools
    if (userData.selectedTools) {
      const toolPrices = {
        'service-menu': 10, 'profile-card': 0, 'landing-page': 0, 'bio': 0,
      }
      userData.selectedTools.forEach((toolId: string) => {
        const price = toolPrices[toolId as keyof typeof toolPrices] || 0
        if (price > 0) {
          oneTimeTotal += price
          lineItems.push({
            price_data: {
              currency: 'usd',
              product_data: {
                name: toolId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
              },
              unit_amount: price * 100,
            },
            quantity: 1,
          })
        }
      })
    }
    
    // Add resources
    if (userData.selectedResources) {
      const resourcePrices = {
        'book': 29, 'course-basic': 99, 'course-advanced': 199, 'templates': 49,
      }
      userData.selectedResources.forEach((resourceId: string) => {
        const price = resourcePrices[resourceId as keyof typeof resourcePrices] || 0
        if (price > 0) {
          oneTimeTotal += price
          lineItems.push({
            price_data: {
              currency: 'usd',
              product_data: {
                name: resourceId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
              },
              unit_amount: price * 100,
            },
            quantity: 1,
          })
        }
      })
    }

    // Determine session type and configuration
    const hasSubscription = userData.subscriptionTier && userData.subscriptionTier !== 'None selected'
    const hasOneTimeServices = oneTimeTotal > 0

    let sessionConfig: any = {
      payment_method_types: ['card'],
      mode: hasSubscription ? 'subscription' : 'payment',
      success_url: `${request.nextUrl.origin}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/?step=7`,
      metadata: {
        orderId: Date.now().toString(),
        hasSubscription: hasSubscription.toString(),
        hasOneTimeServices: hasOneTimeServices.toString(),
        oneTimeTotal: oneTimeTotal.toString(),
      },
    }

    if (hasSubscription) {
      // Subscription + setup fee (one-time services)
      const tier = userData.subscriptionTier as keyof typeof SUBSCRIPTION_PRICES
      const subscriptionPriceId = SUBSCRIPTION_PRICES[tier]

      if (!subscriptionPriceId) {
        console.error('Subscription price ID missing or invalid for tier:', tier)
        return NextResponse.json({ error: 'Subscription is not configured. Please contact support.' }, { status: 500 })
      }

      sessionConfig.line_items = [
        {
          price: subscriptionPriceId,
          quantity: 1,
        },
        ...lineItems, // Add one-time items as setup fees
      ]
    } else {
      // One-time payment only
      sessionConfig.line_items = lineItems
    }

    const session = await stripe.checkout.sessions.create(sessionConfig)

    return NextResponse.json({
      sessionId: session.id,
      url: session.url,
    })
  } catch (error: any) {
    const message = error?.message || 'Unknown error'
    const type = error?.type || 'Error'
    const stripeMessage = error?.raw?.message || error?.raw?.message
    console.error('Error creating combined session:', { type, message, stripeMessage })
    return NextResponse.json({ error: 'Failed to create payment session' }, { status: 500 })
  }
} 