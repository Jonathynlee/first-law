import { Router } from 'express';
import Stripe from 'stripe';
import { products } from '../store/products.js';
import type { CreateCheckoutSessionRequest } from '@first-law/types';

const router = Router();
const stripeSecret = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecret ? new Stripe(stripeSecret, { apiVersion: '2024-06-20' }) : null;

router.post('/session', async (req, res) => {
  if (!stripe) return res.status(500).json({ error: 'Stripe not configured' });
  const body = req.body as CreateCheckoutSessionRequest;
  const line_items = body.items.map(({ productId, quantity }) => {
    const product = products.find(p => p.id === productId);
    if (!product) throw new Error('Invalid product');
    return {
      price_data: {
        currency: 'usd',
        product_data: { name: product.name },
        unit_amount: product.priceCents,
      },
      quantity,
      adjustable_quantity: { enabled: true, minimum: 1, maximum: 10 },
    } as const;
  });

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items,
      success_url: body.successUrl,
      cancel_url: body.cancelUrl,
    });
    res.json({ checkoutUrl: session.url });
  } catch (err) {
    res.status(500).json({ error: 'Stripe session error' });
  }
});

export default router;

