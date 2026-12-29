export interface AuthUser {
  readonly id: string;
  readonly email: string;
}

export interface LoginCredentials {
  readonly email: string;
  readonly password: string;
}
