import Stripe from 'stripe'

// Server-side Stripe instance
export const stripe = process.env.STRIPE_SECRET_KEY 
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-07-30.basil',
    })
  : null

// Client-side Stripe instance
export const getStripe = () => {
  if (typeof window !== 'undefined') {
    return require('@stripe/stripe-js').loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)
  }
  return null
}

// Live-mode subscription price IDs (hardcoded)
export const SUBSCRIPTION_PRICES = {
  verified: 'price_1RsTjeKzirpPVenG6GtTonFR', // $2/week
  gold: 'price_1RsTkJKzirpPVenGCUorxMBh', // $3/week
  platinum: 'price_1RsTkcKzirpPVenG5OGqUE0p', // $4/week
  diamond: 'price_1RsTl2KzirpPVenG5S80GzK3', // $5/week
}

// Service prices for one-time payments (Ad packages)
export const SERVICE_PRICES = {
  '3-ads': 5,
  '5-ads': 10,
  '7-ads': 15,
  '9-ads': 20,
  '11-ads': 25,
  '13-ads': 30,
  '15-ads': 35,
  'picture-desc-bundle': 25,
  'written-ads-only': 15,
  'premium-bundle': 50,
}

// Tool prices
export const TOOL_PRICES = {
  'service-menu': 10,
  'profile-card': 0,
  'landing-page': 0,
  'bio': 0,
}

// Resource prices
export const RESOURCE_PRICES = {
  'book': 29,
  'course-basic': 99,
  'course-advanced': 199,
  'templates': 49,
} 