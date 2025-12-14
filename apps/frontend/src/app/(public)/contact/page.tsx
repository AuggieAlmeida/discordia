import type { Metadata } from 'next';
import { Footer } from '../../../components/layout/Footer';
import { Header } from '../../../components/layout/Header';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

export const metadata: Metadata = {
  title: 'Contato — Discordia',
  description: 'Entre em contato com a equipe Discordia para parcerias, suporte ou mídia.'
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col bg-black">
      <Header />
      <section className="container grid gap-12 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-[var(--secondary)]">
            Fale conosco
          </span>
          <h1 className="text-4xl font-semibold text-white">Vamos conversar?</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Nosso time responde em até 48 horas úteis. Use o formulário ao lado ou envie um e-mail
            direto para contact@discordia.com.
          </p>
          <div className="glass-card space-y-3 border border-white/10 p-6 text-sm text-[var(--text-muted)]">
            <p>
              <strong className="text-white">Suporte:</strong> suporte@discordia.com
            </p>
            <p>
              <strong className="text-white">Parcerias:</strong> partners@discordia.com
            </p>
            <p>
              <strong className="text-white">Imprensa:</strong> press@discordia.com
            </p>
          </div>
        </div>
        <form className="glass-card grid gap-4 border border-white/10 p-8 text-sm text-[var(--text)]">
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-[var(--secondary)]">
              Nome
            </label>
            <Input placeholder="Seu nome completo" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-[var(--secondary)]">
              E-mail
            </label>
            <Input type="email" placeholder="voce@discordia.gg" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-[var(--secondary)]">
              Assunto
            </label>
            <Input placeholder="Parceria, suporte, mídia..." />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.3em] text-[var(--secondary)]">
              Mensagem
            </label>
            <textarea
              className="min-h-[160px] w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
              placeholder="Conte-nos mais detalhes..."
            />
          </div>
          <Button className="justify-self-start px-8 py-3 text-base" type="submit">
            Enviar mensagem
          </Button>
        </form>
      </section>
      <Footer />
    </main>
  );
}


