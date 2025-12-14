"use client";

import { useRouter } from 'next/navigation';
import { RegisterForm } from '../forms/RegisterForm';
import { register } from '../../features/auth/services/authService';
import { useToast } from '../../hooks/useToast';
import { useState } from 'react';

type RegisterValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export function RegisterUserForm() {
  const toast = useToast();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (values: RegisterValues) => {
    setIsLoading(true);
    try {
      await register({
        email: values.email,
        password: values.password
      });
      toast.success('Conta criada com sucesso! Faça login para continuar.');
      router.push('/login');
    } catch (error) {
      toast.error('Não foi possível criar sua conta.');
    } finally {
      setIsLoading(false);
    }
  };

  return <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />;
}


