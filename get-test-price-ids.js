const Stripe = require('stripe');

// You'll need to replace this with your actual test secret key
const stripe = new Stripe('sk_test_your_test_key_here', {
  apiVersion: '2025-07-30.basil',
});

async function getPriceIds() {
  const productIds = [
    'prod_So79xjX4LYaHAA', // Verified Model
    'prod_So79PYt1ndo20X', // Gold Tier
    'prod_So7EnRMEa3XHqd', // Platinum Tier
    'prod_So7ExLPAUg4eb8'  // Diamond Tier
  ];

  for (const productId of productIds) {
    try {
      const prices = await stripe.prices.list({
        product: productId,
        active: true,
      });
      
      console.log(`\nProduct ID: ${productId}`);
      prices.data.forEach(price => {
        console.log(`  Price ID: ${price.id} - ${price.unit_amount / 100} ${price.currency} ${price.recurring?.interval || 'one-time'}`);
      });
    } catch (error) {
      console.error(`Error fetching prices for ${productId}:`, error.message);
    }
  }
}

getPriceIds().catch(console.error); 