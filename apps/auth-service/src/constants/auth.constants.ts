export const AUTH_MESSAGES = {
  HEALTH_OK: 'Auth Service is healthy',
  UNAUTHORIZED: 'Invalid credentials or expired token',
  USER_EXISTS: 'User with this email already exists',
  USER_NOT_FOUND: 'User not found',
} as const;
