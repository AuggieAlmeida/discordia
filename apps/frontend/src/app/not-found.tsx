"use client";

import Link from 'next/link';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
      <div className="glass-card flex max-w-lg flex-col items-center gap-4 p-10 text-center">
        <span className="text-sm uppercase tracking-[0.5em] text-[var(--secondary)]">Erro 404</span>
        <h2 className="text-3xl font-semibold">Página não encontrada</h2>
        <p className="text-sm text-[var(--text-muted)]">
          Talvez ela tenha entrado em modo furtivo. Volte para a página inicial e continue a
          exploração.
        </p>
        <Button variant="secondary" className="px-6">
          <Link href="/">Voltar ao início</Link>
        </Button>
      </div>
    </div>
  );
}


