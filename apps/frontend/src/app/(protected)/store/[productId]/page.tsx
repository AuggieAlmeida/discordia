import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct } from '../../../../features/store/services/storeService';
import { formatCurrency } from '../../../../lib/format';
import { AddToCartButton } from '../../../../components/store/AddToCartButton';

type ProductPageProps = {
  params: Promise<{
    productId: string;
  }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;
  const product = await getProduct(productId);

  if (!product) {
    notFound();
  }

  return (
    <div className="grid gap-10 py-8 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={640}
          height={480}
          className="h-full w-full object-cover"
        />
      </div>
      <div className="space-y-6">
        <div className="space-y-2">
          <Link href="/store" className="text-xs uppercase tracking-[0.4em] text-[var(--secondary)]">
            Loja
          </Link>
          <h1 className="text-3xl font-semibold text-white">{product.name}</h1>
          <p className="text-sm text-[var(--text-muted)]">{product.description}</p>
        </div>
        <p className="text-4xl font-bold text-white">{formatCurrency(product.price)}</p>
        <AddToCartButton product={product} />
        <ul className="space-y-2 text-sm text-[var(--text-muted)]">
          {product.tags.map((tag) => (
            <li key={tag} className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--secondary)]" />
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}


