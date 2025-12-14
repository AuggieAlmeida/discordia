import { NextResponse } from 'next/server';
import { listProducts } from '../../../features/store/services/storeService';

export async function GET() {
  const products = await listProducts();
  return NextResponse.json(products);
}


