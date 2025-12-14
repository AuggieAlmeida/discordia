import { Metadata } from 'next';
import { Footer } from '../../../components/layout/Footer';
import { Header } from '../../../components/layout/Header';
import { CTASection } from '../../../components/sections';

export const metadata: Metadata = {
  title: 'Sobre — Discordia',
  description: 'Conheça a visão, missão e stack técnica do projeto Discordia.'
};

const highlights = [
  {
    title: 'Visão',
    description:
      'Construir o hub definitivo para comunidades gamer, com experiências ricas e integrações nativas.'
  },
  {
    title: 'Missão',
    description:
      'Fornecer uma plataforma segura, performática e modular, pronta para escalar desde o primeiro deploy.'
  },
  {
    title: 'Valores',
    description:
      'Transparência, comunidade e automação. Tudo acompanhado de métricas, monitoramento e segurança.'
  }
];

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <Header />
      <section className="container flex flex-col gap-10 py-24">
        <div className="space-y-4 text-center">
          <span className="text-xs uppercase tracking-[0.4em] text-[var(--secondary)]">
            Sobre o projeto
          </span>
          <h1 className="text-4xl font-semibold text-white md:text-5xl">
            Discordia: ecossistema gamer moderno
          </h1>
          <p className="mx-auto max-w-3xl text-base text-[var(--text-muted)]">
            Um monorepo Next.js + NestJS alimentado por Turborepo, focado em alto desempenho,
            segurança e pipelines automatizados. Tudo construído para suportar comunidades massivas.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((highlight) => (
            <div
              key={highlight.title}
              className="glass-card flex flex-col gap-3 border border-white/10 p-6 text-left"
            >
              <h2 className="text-xl font-semibold text-white">{highlight.title}</h2>
              <p className="text-sm text-[var(--text-muted)]">{highlight.description}</p>
            </div>
          ))}
        </div>
      </section>
      <CTASection />
      <Footer />
    </main>
  );
}


