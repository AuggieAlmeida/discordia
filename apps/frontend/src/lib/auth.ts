import { getServerSession, type NextAuthOptions } from 'next-auth';
import DiscordProvider from 'next-auth/providers/discord';
import CredentialsProvider from 'next-auth/providers/credentials';
import { env } from './env';
import { logger } from './logger';

const providers: NextAuthOptions['providers'] = [];

const discordId = process.env.DISCORD_CLIENT_ID;
const discordSecret = process.env.DISCORD_CLIENT_SECRET;
if (discordId && discordSecret) {
  providers.push(
    DiscordProvider({
      clientId: discordId,
      clientSecret: discordSecret
    })
  );
}

providers.push(
  CredentialsProvider({
    name: 'Credenciais',
    credentials: {
      email: { label: 'Email', type: 'email', placeholder: 'you@example.com' },
      password: { label: 'Password', type: 'password' }
    },
    async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          const response = await fetch(`${env.BACKEND_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials)
          });

          if (!response.ok) return null;

          const { user, token } = await response.json();
          return {
            id: user.id,
            email: user.email,
            name: user.username,
            accessToken: token
          } as any;
        } catch (error) {
          logger.error('Falha ao autenticar com credenciais', { error });
          return null;
        }
      }
    })
);

export const authOptions: NextAuthOptions = {
  secret: env.NEXTAUTH_SECRET,
  providers,
  callbacks: {
    async jwt({ token, user }) {
      if (user && (user as any).accessToken) {
        token.accessToken = (user as any).accessToken;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.sub!;
        (session as any).accessToken = token.accessToken as string | undefined;
      }
      return session;
    }
  }
};

export function authSession() {
  return getServerSession(authOptions);
}

export function getUserRole(session: any): 'member' | 'moderator' | 'administrator' | null {
  if (!session?.user) return null;
  return session.user.role || 'member';
}


