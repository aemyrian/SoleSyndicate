# Stripe Payment Integration Setup Guide

## Overview

This guide will help you set up Stripe payments for your SoleSyndicate application. The integration supports both one-time payments and recurring subscriptions.

## Step 1: Create Stripe Account

1. Go to [stripe.com](https://stripe.com) and sign up for an account
2. Complete the account verification process
3. Switch to **Test Mode** for development (toggle in dashboard)

## Step 2: Get Your API Keys

1. In your Stripe Dashboard, go to **Developers** → **API Keys**
2. Copy these keys:
   - **Publishable Key** (starts with `pk_test_` or `pk_live_`)
   - **Secret Key** (starts with `sk_test_` or `sk_live_`)

## Step 3: Add Environment Variables

Create a `.env.local` file in the project root and add the following (use your own keys from the Stripe dashboard):

```env
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_secret_here
```

Use test keys during development. Switch to live keys only when deploying to production.

## Step 4: Create Products and Prices in Stripe

### For Subscriptions ✅ COMPLETED

You've already created the four subscription products:

- **Verified Model** ($2/week) - Price ID: `price_1RsTjeKzirpPVenG6GtTonFR`
- **Gold Tier** ($3/week) - Price ID: `price_1RsTkJKzirpPVenGCUorxMBh`
- **Platinum Tier** ($4/week) - Price ID: `price_1RsTkcKzirpPVenG5OGqUE0p`
- **Diamond Tier** ($5/week) - Price ID: `price_1RsTl2KzirpPVenG5S80GzK3`

The price IDs have been automatically updated in `lib/stripe.ts`.

### For One-time Services

The one-time services use dynamic pricing, so no products need to be created in Stripe Dashboard. The prices are defined in the code.

## Step 5: Set Up Webhooks

1. In Stripe Dashboard, go to **Developers** → **Webhooks**
2. Click **Add endpoint**
3. Set **Endpoint URL** to: `https://your-domain.com/api/webhooks/stripe`
4. Select these events:
   - `checkout.session.completed`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
5. Click **Add endpoint**
6. Copy the **Webhook signing secret** (starts with `whsec_`)
7. Add it to your `.env.local` as `STRIPE_WEBHOOK_SECRET`

## Step 6: Update Database Schema

Run this migration in your Supabase SQL Editor to add Stripe fields:

```sql
-- Add Stripe-related columns to orders table
ALTER TABLE orders ADD COLUMN stripe_session_id TEXT;
ALTER TABLE orders ADD COLUMN stripe_subscription_id TEXT;
ALTER TABLE orders ADD COLUMN payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed'));
```

## Step 7: Test the Integration

### Test One-time Payments

1. Start your development server: `npm run dev`
2. Go through the sales funnel
3. Select some one-time services
4. Complete the payment flow
5. Check that orders appear in your admin dashboard

### Test Subscriptions

1. Go through the sales funnel
2. Select a subscription plan
3. Complete the subscription payment
4. Verify the subscription appears in Stripe Dashboard

## Step 8: Handle Mixed Orders

Currently, the system handles subscriptions and one-time services separately. For mixed orders:

1. **Option 1**: Complete subscription first, then add one-time services in a separate session
2. **Option 2**: Complete one-time services first, then add subscription separately

This is a limitation of Stripe's checkout sessions - they can't mix one-time payments and subscriptions in a single session.

## Step 9: Production Deployment

### Update Environment Variables

1. Switch Stripe to **Live Mode**
2. Update your environment variables with live keys
3. Update webhook endpoint URL to your production domain
4. Test the complete flow in live mode

### Security Considerations

1. Never expose your secret key in client-side code
2. Always verify webhook signatures
3. Use HTTPS in production
4. Implement proper error handling

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Check that your environment variables are correct
   - Ensure you're using the right mode (test/live)

2. **Webhook not receiving events**
   - Verify webhook endpoint URL is accessible
   - Check webhook signing secret
   - Use Stripe CLI for local testing

3. **Orders not saving after payment**
   - Check webhook endpoint is working
   - Verify database connection
   - Check webhook event logs in Stripe Dashboard

### Testing with Stripe CLI

For local development, you can use Stripe CLI to forward webhooks:

```bash
# Install Stripe CLI
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

This will give you a webhook signing secret to use locally.

## Pricing Structure

### Subscriptions (Weekly)
- **Verified Model**: $2/week
- **Gold Tier**: $3/week
- **Platinum Tier**: $4/week
- **Diamond Tier**: $5/week

### One-time Services (Ad Packages)
- 3 Picture Ads: $5
- 5 Picture Ads: $10
- 7 Picture Ads: $15
- 9 Picture Ads: $20
- 11 Picture Ads: $25
- 13 Picture Ads: $30
- 15 Picture Ads: $35
- Picture + Description Bundle: $25
- Written Ads Only: $15
- Premium Growth Bundle: $50

### Tools
- Service Menu: $10
- Profile Card: Free
- Landing Page: Free
- Pre-Written Bio: Free

### Resources
- How to Brand Yourself Online (Book): $29
- Brand Building Fundamentals (Course): $99
- Advanced Growth Strategies (Course): $199
- Premium Template Pack: $49

## Next Steps

Once Stripe is working, consider:

1. **Email Notifications**: Send confirmation emails after successful payments
2. **Customer Portal**: Allow customers to manage subscriptions
3. **Analytics**: Track payment metrics and conversion rates
4. **Refunds**: Implement refund functionality
5. **Tax Calculation**: Add tax calculation for different regions

## Support

- [Stripe Documentation](https://stripe.com/docs)
- [Stripe Support](https://support.stripe.com)
- [Stripe Discord](https://discord.gg/stripe) 