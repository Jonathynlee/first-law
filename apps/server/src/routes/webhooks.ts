import { Router } from 'express';
import Stripe from 'stripe';

const router = Router();

router.post('/stripe', (req, res) => {
  const sig = req.headers['stripe-signature'] as string | undefined;
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!sig || !webhookSecret || !stripeSecret) {
    // Fallback: accept event without verification in dev
    try {
      const event = JSON.parse((req as any).body?.toString?.() || '{}');
      console.log('Webhook (unverified):', event?.type);
    } catch {}
    return res.json({ received: true, verified: false });
  }

  const stripe = new Stripe(stripeSecret, { apiVersion: '2024-06-20' });
  try {
    const event = stripe.webhooks.constructEvent((req as any).body, sig, webhookSecret);
    if (event.type === 'checkout.session.completed' || event.type === 'payment_intent.succeeded') {
      console.log('Stripe webhook verified:', event.type);
    }
    return res.json({ received: true, verified: true });
  } catch (err) {
    console.error('Webhook signature verification failed', err);
    return res.status(400).send(`Webhook Error`);
  }
});

export default router;

