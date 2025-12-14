"use client";

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { z } from 'zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

const schema = z.object({
  email: z.string().email('Informe um e-mail válido'),
  password: z.string().min(1, 'Digite sua senha')
});

type FormValues = z.infer<typeof schema>;

type LoginFormProps = {
  onSubmit?: (values: FormValues) => Promise<void> | void;
  isLoading?: boolean;
  errorMessage?: string | null;
};

export function LoginForm({ onSubmit, isLoading, errorMessage }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  return (
    <form className="space-y-4" onSubmit={handleSubmit((values) => onSubmit?.(values))}>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          E-mail
        </label>
        <Input placeholder="nome@discordia.gg" type="email" {...register('email')} />
        {errors.email ? (
          <p className="text-xs text-red-400">{errors.email.message}</p>
        ) : null}
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          Senha
        </label>
        <Input placeholder="••••••••" type={showPassword ? 'text' : 'password'} {...register('password')} />
        {errors.password ? (
          <p className="text-xs text-red-400">{errors.password.message}</p>
        ) : null}
        <div className="flex items-center space-x-2 mt-2">
          <input
            type="checkbox"
            id="showPassword"
            checked={showPassword}
            onChange={(e) => setShowPassword(e.target.checked)}
            className="rounded border-[var(--border)] bg-[var(--bg)] text-[var(--primary)] focus:ring-[var(--primary)]"
          />
          <label htmlFor="showPassword" className="text-xs text-[var(--text-muted)]">
            Mostrar senha
          </label>
        </div>
      </div>
      {errorMessage && (
        <p className="text-xs text-red-400">{errorMessage}</p>
      )}
      <Button disabled={isLoading} className="w-full" type="submit">
        {isLoading ? 'Autenticando...' : 'Entrar'}
      </Button>
    </form>
  );
}


