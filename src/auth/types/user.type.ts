export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  bio?: string;
  avatarUrl?: string;
  backgroundUrl?: string;
  createdAt: Date;
  updatedAt: Date;
};
