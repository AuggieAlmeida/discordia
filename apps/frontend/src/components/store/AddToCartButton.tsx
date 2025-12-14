"use client";

import { Button } from '../ui/Button';
import { useCart } from '../../features/store/hooks/useCart';
import type { Product } from '../../types/product';

type AddToCartButtonProps = {
  product: Product;
};

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { add } = useCart();

  return (
    <Button className="px-8 py-3 text-base" onClick={() => add(product)}>
      Adicionar ao carrinho
    </Button>
  );
}


