"use client";

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { User, Settings, LogOut, Shield, BarChart3 } from 'lucide-react';
import { getUserRole } from '../../lib/auth';
import { useTheme } from '../../hooks/useTheme';

interface UserMenuProps {
  onClose: () => void;
}

export function UserMenu({ onClose }: UserMenuProps) {
  const { data: session } = useSession();
  const { theme, toggleTheme } = useTheme();
  const userRole = getUserRole(session);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: '/' });
    onClose();
  };

  const menuItems = [
    {
      label: 'Meu Perfil',
      href: '/profile',
      icon: User,
      show: !!session,
    },
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: BarChart3,
      show: userRole === 'administrator' || userRole === 'moderator',
    },
    {
      label: 'Admin Panel',
      href: '/admin',
      icon: Shield,
      show: userRole === 'administrator',
    },
  ];

  return (
    <div className="space-y-6">
      {/* User Info */}
      {session?.user && (
        <div className="pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-brand flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white font-medium">{session.user.name}</p>
              <p className="text-sm text-gray-400 capitalize">{userRole}</p>
            </div>
          </div>
        </div>
      )}

      {/* Menu Items */}
      <nav className="space-y-2">
        {menuItems
          .filter(item => item.show)
          .map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white"
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          ))}
      </nav>

      {/* Theme Toggle */}
      <div className="pt-4 border-t border-white/10">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white w-full"
        >
          <Settings className="w-5 h-5" />
          <span>Tema: {theme === 'dark' ? 'Escuro' : 'Claro'}</span>
        </button>
      </div>

      {/* Auth Actions */}
      <div className="pt-4 border-t border-white/10 space-y-2">
        {session ? (
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-500/20 transition-colors text-red-400 w-full"
          >
            <LogOut className="w-5 h-5" />
            <span>Sair</span>
          </button>
        ) : (
          <div className="space-y-2">
            <Link
              href="/login"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white w-full"
            >
              <User className="w-5 h-5" />
              <span>Login</span>
            </Link>
            <Link
              href="/register"
              onClick={onClose}
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-brand hover:bg-brand/80 transition-colors text-white w-full text-center"
            >
              Junte-se
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
