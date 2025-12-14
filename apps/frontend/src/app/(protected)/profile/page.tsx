import { Metadata } from 'next';
import { ProfileContent } from '../../../components/profile/ProfileContent';

export const metadata: Metadata = {
  title: 'Perfil — Discordia',
  description: 'Atualize seus dados pessoais, redes sociais e preferências de notificação.'
};

export default function ProfilePage() {
  return <ProfileContent />;
}


