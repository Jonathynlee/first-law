import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import productsRouter from './routes/products.js';
import checkoutRouter from './routes/checkout.js';
import webhooksRouter from './routes/webhooks.js';

const app = express();
app.use(cors());
// Raw body for Stripe webhooks; JSON elsewhere
app.use((req, res, next) => {
  if (req.path === '/api/webhooks/stripe') {
    // @ts-ignore - express type doesn't include raw()
    return express.raw({ type: 'application/json' })(req, res, next);
  }
  return express.json({ limit: '1mb' })(req, res, next);
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/products', productsRouter);
app.use('/api/checkout', checkoutRouter);
app.use('/api/webhooks', webhooksRouter);

const PORT = process.env.PORT || 5174;
app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});

