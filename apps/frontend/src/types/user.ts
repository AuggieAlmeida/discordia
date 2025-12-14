export type UserProfile = {
  id: string;
  displayName: string;
  avatarUrl?: string;
  bio?: string;
  social?: {
    twitter?: string;
    twitch?: string;
    youtube?: string;
  };
  stats?: {
    xp: number;
    level: number;
    achievements: number;
  };
};


