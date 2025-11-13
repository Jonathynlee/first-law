import type { Product } from '@first-law/types';
import data from './products.json' assert { type: 'json' };

export const products: Product[] = data as Product[];

