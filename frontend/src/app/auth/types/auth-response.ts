import {User} from './user';

export type RefreshResponse = {
  accessToken: string;
};

export type LoginResponse = RefreshResponse & {
  refreshToken: string;
  user: User;
};

export type LogoutResponse = {
  ok: boolean;
};

export type UserResponse = {
  user: User;
};
