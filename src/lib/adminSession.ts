export const ADMIN_COOKIE_NAME = 'admin_session';

const devFallbackPassword = 'vagabondo2026';
const devFallbackToken = 'ccdv-admin-token-secure-2026';

export function getAdminPassword(): string {
  if (process.env.ADMIN_PASSWORD) return process.env.ADMIN_PASSWORD;
  if (process.env.NODE_ENV === 'production') return '';
  return devFallbackPassword;
}

export function getAdminToken(): string {
  if (process.env.ADMIN_TOKEN) return process.env.ADMIN_TOKEN;
  if (process.env.NODE_ENV === 'production') return '';
  return devFallbackToken;
}

export function isValidAdminSession(value: string | undefined | null): boolean {
  const token = getAdminToken();
  if (!token || !value) return false;
  return value === token;
}
