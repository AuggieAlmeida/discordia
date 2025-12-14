export type SessionUser = {
  id: string;
  email: string;
  name?: string | null;
  image?: string | null;
  roles?: string[];
  permissions?: string[];
};

export type AuthSession = {
  user: SessionUser | null;
  expires: string;
  accessToken?: string;
  refreshToken?: string;
};


