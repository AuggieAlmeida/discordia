import { Metadata } from 'next';
import { Card } from '../../../components/ui/Card';
import { formatCurrency } from '../../../lib/format';

export const metadata: Metadata = {
  title: 'Dashboard — Discordia',
  description:
    'Acompanhe métricas de servidores, monetização da loja e engajamento em tempo real.'
};

const metrics = [
  { label: 'Receita mensal', value: formatCurrency(48230) },
  { label: 'Jogadores ativos', value: '3.482' },
  { label: 'Servidores monitorados', value: '128' },
  { label: 'Tempo médio online', value: '2h35' }
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 py-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold text-white">Painel administrativo</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Métricas atualizadas com dados do NestJS via tRPC e eventos WebSocket.
        </p>
      </header>
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="bg-white/5">
            <span className="text-xs uppercase tracking-[0.4em] text-[var(--secondary)]">
              {metric.label}
            </span>
            <p className="mt-3 text-2xl font-semibold text-white">{metric.value}</p>
          </Card>
        ))}
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        <Card className="bg-white/5">
          <h2 className="text-lg font-semibold text-white">Atividade em tempo real</h2>
          <p className="mt-2 text-sm text-[var(--text-muted)]">
            Integração com Redis pub/sub para detectar congestionamento nos servidores regionais.
          </p>
        </Card>
        <Card className="bg-white/5">
          <h2 className="text-lg font-semibold text-white">Status de integrações</h2>
          <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
            <li>Stripe — OK (webhooks em 38ms)</li>
            <li>Discord — OK (gateway v10)</li>
            <li>Supabase — OK (latência média 12ms)</li>
            <li>MongoDB Atlas — OK (replica set em 3 AZs)</li>
          </ul>
        </Card>
      </section>
    </div>
  );
}


