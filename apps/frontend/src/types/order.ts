import type { Product } from './product';

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'failed' | 'refunded';

export type Order = {
  id: string;
  userId: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
  items: Array<{
    product: Product;
    quantity: number;
    unitPrice: number;
  }>;
};


