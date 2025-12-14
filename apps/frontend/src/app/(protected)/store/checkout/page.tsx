import type { Metadata } from 'next';
import { CheckoutContent } from '../../../../components/store/CheckoutContent';

export const metadata: Metadata = {
  title: 'Checkout — Discordia',
  description: 'Finalize sua compra de produtos e assinaturas Discordia.'
};

export default function CheckoutPage() {
  return <CheckoutContent />;
}


