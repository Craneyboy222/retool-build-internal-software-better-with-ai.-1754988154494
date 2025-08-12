/* Authentication types */

/**
 * Represents authentication credentials.
 */
export interface AuthCredentials {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

/**
 * Represents a login request.
 */
export interface LoginRequest {
  username: string;
  password: string;
}

/**
 * Represents a login response.
 */
export interface LoginResponse {
  user: User;
  credentials: AuthCredentials;
}