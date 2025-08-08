import { NextRequest, NextResponse } from 'next/server'
import { stripe, SERVICE_PRICES, TOOL_PRICES, RESOURCE_PRICES } from '../../../../lib/stripe'

export async function POST(request: NextRequest) {
  try {
    if (!stripe) {
      return NextResponse.json(
        { error: 'Stripe is not configured' },
        { status: 500 }
      )
    }

    const { items, orderData } = await request.json()

    // Calculate total amount
    let totalAmount = 0
    const lineItems: any[] = []

    // Add services
    if (items.services) {
      Object.entries(items.services).forEach(([serviceId, quantity]) => {
        const price = SERVICE_PRICES[serviceId as keyof typeof SERVICE_PRICES] || 0
        const amount = price * (quantity as number)
        totalAmount += amount
        
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: serviceId.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()),
            },
            unit_amount: price * 100, // Stripe expects amounts in cents
          },
          quantity: quantity as number,
        })
      })
    }

    // Add tools
    if (items.tools) {
      items.tools.forEach((toolId: string) => {
        const price = TOOL_PRICES[toolId as keyof typeof TOOL_PRICES] || 0
        totalAmount += price
        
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
      })
    }

    // Add resources
    if (items.resources) {
      items.resources.forEach((resourceId: string) => {
        const price = RESOURCE_PRICES[resourceId as keyof typeof RESOURCE_PRICES] || 0
        totalAmount += price
        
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
      })
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/payment-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/payment-cancelled`,
      metadata: {
        totalAmount: totalAmount.toString(),
        orderId: Date.now().toString(), // Use timestamp as order ID
      },
    })

    return NextResponse.json({ sessionId: session.id, url: session.url })
  } catch (error) {
    console.error('Error creating checkout session:', error)
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    )
  }
} 