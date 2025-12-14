"use client";

import { ProfileForm } from '../forms/ProfileForm';
import { useUser } from '../../features/user/hooks/useUser';

export function ProfileContent() {
  const { profile } = useUser();

  return (
    <div className="space-y-6 py-8">
      <header className="space-y-1">
        <h1 className="text-3xl font-semibold text-white">Perfil</h1>
        <p className="text-sm text-[var(--text-muted)]">
          Gerencie suas informações públicas e configurações de comunidade.
        </p>
      </header>
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <ProfileForm
          defaultValues={{
            displayName: profile?.displayName,
            bio: profile?.bio,
            twitch: profile?.social?.twitch,
            twitter: profile?.social?.twitter
          }}
        />
      </div>
    </div>
  );
}


