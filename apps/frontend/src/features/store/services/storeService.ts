import { apiFetch } from '../../../lib/api';
import type { Paginated } from '../../../types/api';
import type { Product } from '../../../types/product';

const fallbackProducts: Product[] = [
  {
    id: 'controller-pro',
    name: 'Controller Pro RGB',
    description: 'Controle premium com conectividade baixa latência e triggers responsivos.',
    price: 899.9,
    imageUrl:
      'https://images.unsplash.com/photo-1618005198900-81a0fe0ed11b?auto=format&fit=crop&w=800&q=80',
    stock: 42,
    category: 'hardware',
    tags: ['hardware', 'rgb']
  },
  {
    id: 'discordia-pass',
    name: 'Discordia Pass+',
    description: 'Assinatura mensal com perks exclusivos e servidores dedicados.',
    price: 49.9,
    imageUrl:
      'https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=800&q=80',
    stock: 999,
    category: 'subscription',
    tags: ['subscription']
  }
];

export async function listProducts(params?: { page?: number; search?: string }) {
  try {
    return await apiFetch<Paginated<Product>>('/store/products', {
      searchParams: {
        page: params?.page,
        search: params?.search
      }
    });
  } catch (error) {
    console.warn('Usando produtos mockados devido a falha na API', error);
    return {
      items: fallbackProducts,
      total: fallbackProducts.length,
      page: params?.page ?? 1,
      pageSize: fallbackProducts.length
    } satisfies Paginated<Product>;
  }
}

export async function getProduct(productId: string) {
  try {
    return await apiFetch<Product>(`/store/products/${productId}`);
  } catch (error) {
    console.warn('Produto mock retornado', error);
    return (
      fallbackProducts.find((product) => product.id === productId) ?? fallbackProducts[0]
    );
  }
}


