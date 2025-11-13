import { Router } from 'express';
import { products } from '../store/products.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json(products);
});

router.get('/:slug', (req, res) => {
  const product = products.find(p => p.slug === req.params.slug);
  if (!product) return res.status(404).json({ error: 'Not found' });
  res.json(product);
});

export default router;

