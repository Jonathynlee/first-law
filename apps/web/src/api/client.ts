import type { CreateCheckoutSessionRequest, CreateCheckoutSessionResponse, Product } from '@first-law/types';

export async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('/api/products');
  return res.json();
}

export async function fetchProduct(slug: string): Promise<Product> {
  const res = await fetch(`/api/products/${slug}`);
  return res.json();
}

export async function createCheckoutSession(payload: CreateCheckoutSessionRequest): Promise<CreateCheckoutSessionResponse> {
  const res = await fetch('/api/checkout/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return res.json();
}

