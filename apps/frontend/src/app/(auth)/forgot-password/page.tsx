import Link from 'next/link';
import type { Metadata } from 'next';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

export const metadata: Metadata = {
  title: 'Recuperar senha — Discordia',
  description: 'Solicite um link de redefinição de senha para sua conta Discordia.'
};

export default function ForgotPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-black">
      <div className="glass-card w-full max-w-md space-y-6 border border-white/10 p-10 text-center">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-white">Recuperar senha</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Enviaremos um e-mail com instruções para redefinir sua senha.
          </p>
        </div>
        <form className="space-y-4">
          <Input type="email" placeholder="seu-email@discordia.gg" />
          <Button className="w-full justify-center" type="submit">
            Enviar link
          </Button>
        </form>
        <Link href="/login" className="text-xs text-[var(--secondary)]">
          Voltar para login
        </Link>
      </div>
    </main>
  );
}


