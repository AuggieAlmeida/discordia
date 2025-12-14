import type { Metadata } from 'next';
import { Providers } from '../components/layout/Providers';
import './globals.css';

export const metadata: Metadata = {
  title: 'Discordia — Plataforma gamer unificada',
  description:
    'Comunidade, loja e servidores para gamers em um ecossistema Next.js + NestJS.',
  metadataBase: new URL('https://discordia.local')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="icon" href="/icons/favicon.ico" />
      </head>
      <body className="antialiased">
        <div className="min-h-screen bg-black text-white">
          <Providers>{children}</Providers>
        </div>
      </body>
    </html>
  );
}


