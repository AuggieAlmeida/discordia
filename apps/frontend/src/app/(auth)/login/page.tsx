import Link from 'next/link';
import type { Metadata } from 'next';
import { CredentialsLoginForm } from '../../../components/auth/CredentialsLoginForm';
import { DiscordLoginButton } from '../../../components/auth/DiscordLoginButton';

export const metadata: Metadata = {
  title: 'Entrar — Discordia',
  description: 'Acesse sua conta Discordia com Discord OAuth ou credenciais.'
};

export default function LoginPage() {
  return (
    <div className="space-y-6 text-center">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-white">Bem-vindo ao Discordia</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Entre com Discord ou use suas credenciais para continuar.
        </p>
      </div>
      <div className="space-y-4">
        <DiscordLoginButton />
        <CredentialsLoginForm />
      </div>
      <div className="text-xs text-[var(--text-muted)]">
        Não tem conta?{' '}
        <Link href="/register" className="text-[var(--secondary)]">
          Cadastre-se aqui
        </Link>
      </div>
      <Link href="/forgot-password" className="text-xs text-[var(--secondary)]">
        Esqueci minha senha
      </Link>
    </div>
  );
}


