import { apiFetch } from '../../../lib/api';
import type { UserProfile } from '../../../types/user';

const fallbackProfile: UserProfile = {
  id: 'mock-user',
  displayName: 'Gael Saek',
  bio: 'Construtor do ecossistema Discordia. Segurança, automação e comunidades.',
  social: {
    twitter: 'https://twitter.com/discordia'
  },
  stats: {
    xp: 12400,
    level: 42,
    achievements: 18
  }
};

export async function fetchProfile() {
  try {
    return await apiFetch<UserProfile>('/users/me');
  } catch (error) {
    console.warn('Perfil mockado retornado', error);
    return fallbackProfile;
  }
}


