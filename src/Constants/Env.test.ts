import { describe, expect, it } from 'vitest';
import { parseEnv } from './Env';

describe('parseEnv', () => {
  it('leaves login off by default', () => {
    expect(parseEnv({}).authEnabled).toBe(false);
  });

  it('rejects a mistyped login flag', () => {
    expect(() => parseEnv({ VITE_AUTH_ENABLED: 'True' })).toThrow('VITE_AUTH_ENABLED');
  });

  it('requires the identity server settings when login is on', () => {
    expect(() => parseEnv({ VITE_AUTH_ENABLED: 'true' })).toThrow('VITE_AUTH_URL');
  });
});
