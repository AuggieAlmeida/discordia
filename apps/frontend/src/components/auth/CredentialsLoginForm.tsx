"use client";

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { LoginForm } from '../forms/LoginForm';
import { useAuth } from '../../features/auth/hooks/useAuth';
import { useToast } from '../../hooks/useToast';

type LoginValues = {
  email: string;
  password: string;
};

export function CredentialsLoginForm() {
  const { loginWithCredentials, isLoading } = useAuth();
  const router = useRouter();
  const toast = useToast();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (values: LoginValues) => {
    setErrorMessage(null);
    try {
      const result = await loginWithCredentials(values.email, values.password);
      if (result?.error) {
        setErrorMessage('E-mail ou senha incorretos.');
        toast.error('E-mail ou senha incorretos.');
      } else {
        router.push('/');
      }
    } catch (error: any) {
      setErrorMessage('Erro ao fazer login. Tente novamente.');
      toast.error('Erro ao fazer login. Tente novamente.');
    }
  };

  return <LoginForm onSubmit={handleSubmit} isLoading={isLoading} errorMessage={errorMessage} />;
}


