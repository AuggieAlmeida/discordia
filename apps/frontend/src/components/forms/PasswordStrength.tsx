"use client";

import { useMemo } from 'react';
import { Check, X } from 'lucide-react';

interface PasswordStrengthProps {
  password: string;
}

export function PasswordStrength({ password }: PasswordStrengthProps) {
  const criteria = useMemo(() => {
    return {
      length: password.length >= 12,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      digit: /\d/.test(password),
      special: /[@$!%*?&]/.test(password),
    };
  }, [password]);

  const allValid = Object.values(criteria).every(Boolean);

  return (
    <div className="space-y-1">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--secondary)]">
        Força da senha
      </p>
      <div className="space-y-1">
        <div className="flex items-center space-x-2">
          {criteria.length ? (
            <Check className="h-3 w-3 text-green-500" />
          ) : (
            <X className="h-3 w-3 text-red-500" />
          )}
          <span className="text-xs text-[var(--text-muted)]">Pelo menos 12 caracteres</span>
        </div>
        <div className="flex items-center space-x-2">
          {criteria.lowercase ? (
            <Check className="h-3 w-3 text-green-500" />
          ) : (
            <X className="h-3 w-3 text-red-500" />
          )}
          <span className="text-xs text-[var(--text-muted)]">Uma letra minúscula</span>
        </div>
        <div className="flex items-center space-x-2">
          {criteria.uppercase ? (
            <Check className="h-3 w-3 text-green-500" />
          ) : (
            <X className="h-3 w-3 text-red-500" />
          )}
          <span className="text-xs text-[var(--text-muted)]">Uma letra maiúscula</span>
        </div>
        <div className="flex items-center space-x-2">
          {criteria.digit ? (
            <Check className="h-3 w-3 text-green-500" />
          ) : (
            <X className="h-3 w-3 text-red-500" />
          )}
          <span className="text-xs text-[var(--text-muted)]">Um número</span>
        </div>
        <div className="flex items-center space-x-2">
          {criteria.special ? (
            <Check className="h-3 w-3 text-green-500" />
          ) : (
            <X className="h-3 w-3 text-red-500" />
          )}
          <span className="text-xs text-[var(--text-muted)]">Um caractere especial (@$!%*?&)</span>
        </div>
      </div>
    </div>
  );
}
