export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  glbModel?: string;
  inStock: boolean;
};

export type CartItem = {
  productId: string;
  quantity: number;
};

export type CreateCheckoutSessionRequest = {
  items: { productId: string; quantity: number }[];
  successUrl: string;
  cancelUrl: string;
};

export type CreateCheckoutSessionResponse = {
  checkoutUrl: string;
};

export type Order = {
  id: string;
  items: CartItem[];
  totalCents: number;
  paid: boolean;
  createdAt: string;
};

