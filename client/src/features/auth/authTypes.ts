export interface AuthState {
  token: string | null;
  role: string | null;
  isAuthenticated: boolean;
}