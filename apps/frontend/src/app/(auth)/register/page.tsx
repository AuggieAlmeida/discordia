import Link from 'next/link';
import type { Metadata } from 'next';
import { RegisterUserForm } from '../../../components/auth/RegisterUserForm';

export const metadata: Metadata = {
  title: 'Criar conta — Discordia',
  description: 'Registre-se para acessar loja, servidores e dashboard do Discordia.'
};

export default function RegisterPage() {
  return (
    <div className="space-y-6 text-center">
      <div className="space-y-2">
        <h1 className="text-2xl font-semibold text-white">Criar conta</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Configure seu perfil e desbloqueie recursos exclusivos da comunidade.
        </p>
      </div>
      <RegisterUserForm />
      <div className="text-xs text-[var(--text-muted)]">
        Já faz parte?{' '}
        <Link href="/login" className="text-[var(--secondary)]">
          Fazer login
        </Link>
      </div>
    </div>
  );
}


