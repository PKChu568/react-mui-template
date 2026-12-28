import { DEFAULT_APP_NAME } from './AppName';

type RawEnv = Partial<Record<keyof ImportMetaEnv, unknown>>;

const readFlag = (raw: RawEnv, name: keyof ImportMetaEnv): boolean => {
  const value = raw[name] ?? '';
  if (value === 'true') return true;
  if (value === 'false' || value === '') return false;
  // A typo such as "True" must not silently turn login off
  throw new Error(`${name} must be "true" or "false", but it is "${String(value)}".`);
};

const readText = (raw: RawEnv, name: keyof ImportMetaEnv, fallback = ''): string => {
  const value = raw[name];
  return typeof value === 'string' && value !== '' ? value : fallback;
};

export const parseEnv = (raw: RawEnv) => {
  const env = {
    appName: readText(raw, 'VITE_APP_NAME', DEFAULT_APP_NAME),
    baseUrl: readText(raw, 'VITE_BASE_URL', '/api'),
    authEnabled: readFlag(raw, 'VITE_AUTH_ENABLED'),
    authUrl: readText(raw, 'VITE_AUTH_URL'),
    clientId: readText(raw, 'VITE_CLIENT_ID'),
    oidcScopes: readText(raw, 'VITE_OIDC_SCOPES', 'openid profile offline_access'),
  };

  if (env.authEnabled && (!env.authUrl || !env.clientId)) {
    throw new Error('VITE_AUTH_ENABLED is true, so VITE_AUTH_URL and VITE_CLIENT_ID must be set.');
  }

  return env;
};

export const ENV = parseEnv(import.meta.env);
