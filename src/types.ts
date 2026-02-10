export type Tab = "account" | "appearance" | "notifications" | "security";

export type Theme = "light" | "dark";

export interface UserSettings {
  username: string;
  theme: Theme;
  notifications: boolean;
  twoFactorAuth: boolean;
}
