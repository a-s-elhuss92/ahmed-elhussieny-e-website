const fs = require('fs');
let content = fs.readFileSync('server.ts', 'utf8');

content = content.replace(/import Stripe from 'stripe';[\s\S]*?app\.post\('\/api\/create-checkout-session'[\s\S]*?\}\);/g, '');

const stripeCode = `
import Stripe from 'stripe';

let stripeClient = null;
function getStripe() {
  if (!stripeClient) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (key) {
      stripeClient = new Stripe(key, { apiVersion: '2023-10-16' });
    }
  }
  return stripeClient;
}
`;

const stripeEndpoint = `
app.post('/api/create-checkout-session', async (req, res) => {
  const stripe = getStripe();
  if (!stripe) {
    return res.status(500).json({ error: 'Stripe is not configured on the server.' });
  }

  try {
    const { courseId, title, price, uid } = req.body;
    
    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: title,
              description: \`Course ID: \${courseId}\`,
            },
            unit_amount: Math.round(price * 100), // in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: \`\${process.env.APP_URL || 'http://localhost:3000'}/?payment_success=true&courseId=\${courseId}&orderId={CHECKOUT_SESSION_ID}\`,
      cancel_url: \`\${process.env.APP_URL || 'http://localhost:3000'}/?payment_canceled=true\`,
      metadata: {
        courseId,
        uid,
      }
    });

    res.json({ id: session.id, url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ error: error.message });
  }
});
`;

content = stripeCode + '\n' + content;
content = content.replace('app.use(cookieParser());', 'app.use(cookieParser());\n' + stripeEndpoint);
fs.writeFileSync('server.ts', content);
