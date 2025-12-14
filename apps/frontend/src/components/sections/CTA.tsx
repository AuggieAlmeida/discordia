import { Button } from '../ui/Button';

export function CTASection() {
  return (
    <section className="container py-24 text-center">
      <div className="glass-card relative overflow-hidden border-white/10 bg-gradient-to-br from-[var(--primary)]/15 via-slate-900/80 to-[var(--secondary)]/10 px-12 py-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,58,237,0.25),transparent_60%)]" />
        <div className="relative space-y-6">
          <span className="text-xs uppercase tracking-[0.5em] text-[var(--secondary)]">
            Pronto para a próxima temporada?
          </span>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Lance sua comunidade com infraestrutura profissional
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-[var(--text-muted)] md:text-base">
            O Discordia garante autenticação segura, APIs performáticas e UI escalável. Integre com
            o backend NestJS em minutos com clientes tRPC prontos.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button className="px-8 py-3 text-base">Solicitar demonstração</Button>
            <Button variant="secondary" className="px-8 py-3 text-base">
              Documentação
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}


