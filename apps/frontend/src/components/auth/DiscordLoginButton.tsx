"use client";

import { Button } from '../ui/Button';
import { useAuth } from '../../features/auth/hooks/useAuth';

export function DiscordLoginButton() {
  const { loginWithDiscord, isLoading } = useAuth();

  return (
    <Button
      className="w-full justify-center"
      onClick={() => loginWithDiscord()}
      disabled={isLoading}
      type="button"
    >
      Entrar com Discord
    </Button>
  );
}


