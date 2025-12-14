"use client";

import { useMemo } from 'react';
import { useCartStore } from '../../../store/useCartStore';
import type { Product } from '../../../types/product';

export function useCart() {
  const items = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);

  const total = useMemo(
    () => items.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [items]
  );

  const add = (product: Product, quantity = 1) => addToCart(product, quantity);

  return {
    items,
    total,
    size: items.length,
    add,
    removeFromCart,
    clearCart
  };
}


