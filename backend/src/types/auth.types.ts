
export interface AuthenticatedUser {
  userId: string;
  username: string;
  displayName?: string;
}

export interface MicrosoftTokenResponse {
  accessToken: string;
  expiresOn: Date | null;
  scopes: string[];
}

export interface AuthenticationStatus {
  authenticated: boolean;
  user?: AuthenticatedUser;
}
