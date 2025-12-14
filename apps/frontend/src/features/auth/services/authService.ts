import { backendUrl } from '../../../lib/env';

const AUTH_ENDPOINT = `${backendUrl()}/auth`;

export type CredentialsPayload = {
  email: string;
  password: string;
};

export async function register(payload: CredentialsPayload) {
  const response = await fetch(`${AUTH_ENDPOINT}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Não foi possível criar sua conta. Tente novamente.');
  }

  return response.json();
}

export async function requestPasswordReset(email: string) {
  const response = await fetch(`${AUTH_ENDPOINT}/forgot-password`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email })
  });

  if (!response.ok) {
    throw new Error('Não foi possível enviar o e-mail de recuperação.');
  }

  return response.json();
}


