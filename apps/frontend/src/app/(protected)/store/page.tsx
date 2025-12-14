import Link from 'next/link';
import { listProducts } from '../../../features/store/services/storeService';
import { formatCurrency } from '../../../lib/format';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';

export default async function StorePage() {
  const products = await listProducts();

  return (
    <div className="space-y-8 py-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold text-white">Loja Discordia</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Produtos digitais, DLCs e serviços premium para sua comunidade.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {products.items.map((product) => (
          <Card key={product.id} className="border-white/10 bg-white/5">
            <div className="space-y-3">
              <h2 className="text-lg font-semibold text-white">{product.name}</h2>
              <p className="text-sm text-[var(--text-muted)]">{product.description}</p>
              <p className="text-xl font-bold text-white">{formatCurrency(product.price)}</p>
            </div>
            <Button asChild className="mt-6 w-full justify-center">
              <Link href={`/store/${product.id}`}>Ver detalhes</Link>
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
}


