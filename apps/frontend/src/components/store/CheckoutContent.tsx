"use client";

import { useMemo } from 'react';
import { useCart } from '../../features/store/hooks/useCart';
import { formatCurrency } from '../../lib/format';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

export function CheckoutContent() {
  const { total } = useCart();

  const fees = useMemo(() => total * 0.05, [total]);
  const grandTotal = useMemo(() => total + fees, [total, fees]);

  return (
    <div className="grid gap-10 py-8 lg:grid-cols-[1.2fr_0.8fr]">
      <form className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-white">Informações pessoais</h2>
          <div className="mt-3 grid gap-4 md:grid-cols-2">
            <Input placeholder="Nome completo" />
            <Input placeholder="E-mail" type="email" />
            <Input placeholder="CPF / CNPJ" />
            <Input placeholder="Celular" />
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white">Pagamento</h2>
          <div className="mt-3 grid gap-4">
            <Input placeholder="Número do cartão" />
            <div className="grid grid-cols-[2fr_1fr] gap-4">
              <Input placeholder="Validade (MM/AA)" />
              <Input placeholder="CVV" />
            </div>
            <Input placeholder="Nome impresso no cartão" />
          </div>
        </div>
        <Button className="px-8 py-3 text-base" type="submit">
          Confirmar pagamento
        </Button>
      </form>
      <aside className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-lg font-semibold text-white">Resumo</h2>
        <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
          <span>Subtotal</span>
          <span>{formatCurrency(total)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-[var(--text-muted)]">
          <span>Taxas</span>
          <span>{formatCurrency(fees)}</span>
        </div>
        <div className="flex items-center justify-between text-lg font-semibold text-white">
          <span>Total</span>
          <span>{formatCurrency(grandTotal)}</span>
        </div>
        <p className="text-xs text-[var(--text-muted)]">
          Pagamentos processados com Stripe e Mercado Pago. Transações criptografadas.
        </p>
      </aside>
    </div>
  );
}


