import { NextResponse } from 'next/server';
import { logger } from '../../../lib/logger';

export async function POST(request: Request) {
  const payload = await request.json();
  logger.info('Webhook recebido', { payload });
  return NextResponse.json({ received: true });
}


