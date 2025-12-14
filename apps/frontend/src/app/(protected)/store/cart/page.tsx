import { Metadata } from 'next';
import { CartContent } from '../../../../components/store/CartContent';

export const metadata: Metadata = {
  title: 'Carrinho — Discordia',
  description: 'Revise os itens adicionados antes de concluir sua compra.'
};

export default function CartPage() {
  return (
    <div className="py-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-white">Carrinho</h1>
        <p className="text-sm text-[var(--text-muted)]">Gerencie seus itens e finalize a compra.</p>
      </header>
      <CartContent />
    </div>
  );
}


