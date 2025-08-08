# Email Notification Setup

## Overview
The app now sends email notifications to `you@example.com` whenever a new order is received or when an existing order is completed.

## Email Service: Resend
We're using [Resend](https://resend.com) for email delivery. It's modern, reliable, and has a generous free tier (3,000 emails/month).

## Setup Steps

### 1. Create Resend Account
1. Go to [resend.com](https://resend.com)
2. Sign up for a free account
3. Verify your email address

### 2. Get API Key
1. In your Resend dashboard, go to "API Keys"
2. Create a new API key
3. Copy the API key (starts with `re_`)

### 3. Add to Environment Variables
Add this to your `.env.local` file:
```
RESEND_API_KEY=re_your_api_key_here
```

### 4. For Production (Vercel)
Add the same environment variable in your Vercel dashboard:
- Go to your project settings
- Add environment variable: `RESEND_API_KEY`
- Value: Your Resend API key

## Email Features

### What's Included in Each Email:
- ✅ Order ID and customer details
- ✅ Contact information (Discord/Telegram)
- ✅ Selected subscription tier
- ✅ All selected services, tools, and resources
- ✅ Total payment amount
- ✅ Payment status
- ✅ Order timestamp
- ✅ Link to profile image (if uploaded)
- ✅ Beautiful, professional HTML formatting

### When Emails Are Sent:
- 📧 **New Order**: When a customer completes payment and a new order is created
- 📧 **Order Completion**: When an existing order is updated to complete status

### Fallback System:
- If Resend fails or no API key is provided, the email content is logged to the console
- This ensures you never miss order notifications

## Customization

### Change Email Address:
Edit `app/api/send-order-notification/route.ts` and change:
```typescript
to: 'you@example.com'
```

### Change From Address:
You can change the "from" address to your domain once you have one:
```typescript
from: 'orders@yourdomain.com'
```

### Email Template:
The email template is fully customizable in the `formatOrderDetails` function in the same file.

## Testing
1. Complete a test order in your app
2. Check your email at `Greenfox419@gmail.com`
3. You should receive a beautifully formatted email with all order details

## Troubleshooting

### No Emails Received:
1. Check if `RESEND_API_KEY` is set correctly
2. Check the console logs for any errors
3. Verify your Resend account is active

### Email Delivery Issues:
1. Check your spam folder
2. Verify the email address is correct
3. Check Resend dashboard for delivery status

## Cost
- **Free Tier**: 3,000 emails/month
- **Paid**: $20/month for 50,000 emails
- Perfect for most small to medium businesses 