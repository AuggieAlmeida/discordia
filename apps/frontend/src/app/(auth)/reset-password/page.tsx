import type { Metadata } from 'next';
import { Button } from '../../../components/ui/Button';
import { Input } from '../../../components/ui/Input';

export const metadata: Metadata = {
  title: 'Redefinir senha — Discordia',
  description: 'Defina uma nova senha para sua conta após validar o token enviado por e-mail.'
};

export default function ResetPasswordPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-black">
      <div className="glass-card w-full max-w-md space-y-6 border border-white/10 p-10 text-center">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-white">Redefinir senha</h1>
          <p className="text-sm text-[var(--text-muted)]">
            Crie uma nova senha forte para continuar usando o Discordia.
          </p>
        </div>
        <form className="space-y-4">
          <Input type="password" placeholder="Nova senha" />
          <Input type="password" placeholder="Confirmar senha" />
          <Button className="w-full justify-center" type="submit">
            Atualizar senha
          </Button>
        </form>
      </div>
    </main>
  );
}


