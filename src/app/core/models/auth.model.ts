export interface AuthResponse {
  user: import('./user.model').User;
  token: string;
}

export interface RegisterCredentials {
  username: string;
  email: string;
  password?: string; // Kept simple
}

export interface LoginCredentials {
  email: string;
  password?: string;
}
