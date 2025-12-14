import NextAuth, { DefaultSession } from 'next-auth';

// Module augmentation for NextAuth - add id and accessToken to session
declare module 'next-auth' {
  interface Session {
    user: (DefaultSession['user'] & { id: string }) | null;
    accessToken?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken?: string;
  }
}
