"use client";

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { z } from 'zod';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { PasswordStrength } from './PasswordStrength';

const schema = z
  .object({
    username: z.string().min(3, 'Use pelo menos 3 caracteres'),
    email: z.string().email('Informe um e-mail válido'),
    password: z.string().min(12, 'Crie uma senha com ao menos 12 caracteres').regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      'Senha deve conter pelo menos uma letra minúscula, uma maiúscula, um número e um caractere especial'
    ),
    confirmPassword: z.string()
  })
  .refine((values) => values.password === values.confirmPassword, {
    message: 'As senhas precisam ser iguais',
    path: ['confirmPassword']
  });

type FormValues = z.infer<typeof schema>;

type RegisterFormProps = {
  onSubmit?: (values: FormValues) => Promise<void> | void;
  isLoading?: boolean;
};

export function RegisterForm({ onSubmit, isLoading }: RegisterFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: '',
      email: '',
      password: '',
      confirmPassword: ''
    }
  });

  const password = watch('password');

  return (
    <form className="space-y-4" onSubmit={handleSubmit((values) => onSubmit?.(values))}>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          Usuário
        </label>
        <Input placeholder="nickname" {...register('username')} />
        {errors.username ? (
          <p className="text-xs text-red-400">{errors.username.message}</p>
        ) : null}
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          E-mail
        </label>
        <Input placeholder="nome@discordia.gg" type="email" {...register('email')} />
        {errors.email ? <p className="text-xs text-red-400">{errors.email.message}</p> : null}
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          Senha
        </label>
        <Input placeholder="Crie uma senha segura" type={showPassword ? 'text' : 'password'} {...register('password')} />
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
        {errors.password ? (
          <p className="text-xs text-red-400">{errors.password.message}</p>
        ) : null}
        <PasswordStrength password={password} />
      </div>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
          Confirmar senha
        </label>
        <Input placeholder="Repita sua senha" type={showConfirmPassword ? 'text' : 'password'} {...register('confirmPassword')} />
        {errors.confirmPassword ? (
          <p className="text-xs text-red-400">{errors.confirmPassword.message}</p>
        ) : null}
        <div className="flex items-center space-x-2 mt-2">
          <input
            type="checkbox"
            id="showConfirmPassword"
            checked={showConfirmPassword}
            onChange={(e) => setShowConfirmPassword(e.target.checked)}
            className="rounded border-[var(--border)] bg-[var(--bg)] text-[var(--primary)] focus:ring-[var(--primary)]"
          />
          <label htmlFor="showConfirmPassword" className="text-xs text-[var(--text-muted)]">
            Mostrar senha
          </label>
        </div>
      </div>
      <Button disabled={isLoading} className="w-full" type="submit">
        {isLoading ? 'Criando conta...' : 'Criar conta'}
      </Button>
    </form>
  );
}


