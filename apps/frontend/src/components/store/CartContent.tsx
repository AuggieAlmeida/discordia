"use client";

import Link from 'next/link';
import { useCart } from '../../features/store/hooks/useCart';
import { formatCurrency } from '../../lib/format';
import { Button } from '../ui/Button';

export function CartContent() {
  const { items, total, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-sm text-[var(--text-muted)]">
        Seu carrinho está vazio. <Link href="/store">Volte para a loja</Link> e adicione itens!
      </div>
    );
  }

  return (
    <div className="mt-8 space-y-6">
      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.product.id}
            className="flex items-start justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div>
              <h3 className="text-base font-semibold text-white">{item.product.name}</h3>
              <p className="text-sm text-[var(--text-muted)]">{item.product.description}</p>
              <p className="mt-2 text-sm font-medium text-white">
                {item.quantity} × {formatCurrency(item.product.price)}
              </p>
            </div>
            <Button
              variant="secondary"
              className="px-4 py-2 text-xs"
              onClick={() => removeFromCart(item.product.id)}
            >
              Remover
            </Button>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/10 p-4">
        <span className="text-lg font-semibold text-white">Total</span>
        <span className="text-2xl font-bold text-white">{formatCurrency(total)}</span>
      </div>
      <div className="flex gap-4">
        <Button variant="secondary" onClick={clearCart} className="px-6">
          Limpar carrinho
        </Button>
        <Button asChild className="px-6">
          <Link href="/store/checkout">Finalizar compra</Link>
        </Button>
      </div>
    </div>
  );
}


