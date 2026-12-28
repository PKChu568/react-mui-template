import { screen, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { User } from 'oidc-client-ts';
import { beforeEach, expect, it, vi } from 'vitest';
import { db } from '@/Mocks/data';
import { server } from '@/Mocks/server';
import { renderApp } from '@/Test/renderApp';

const AUTH_URL = 'https://identity.test';

beforeEach(() => {
  vi.stubEnv('VITE_AUTH_ENABLED', 'true');
  vi.stubEnv('VITE_AUTH_URL', AUTH_URL);
  vi.stubEnv('VITE_CLIENT_ID', 'client');
});

const getUserManager = async () => (await import('./AuthConfig')).userManager!;

const signIn = async () => {
  await (await getUserManager()).storeUser(new User({
    access_token: 'token-123',
    token_type: 'Bearer',
    profile: { sub: '1', iss: AUTH_URL, aud: 'client', exp: 0, iat: 0 },
    expires_at: Math.floor(Date.now() / 1000) + 3600,
  }));
};

it('redirects to login once and remembers the page', async () => {
  const redirect = vi.fn().mockResolvedValue(undefined);
  await renderApp('/services/projects?tab=2', async () => {
    vi.spyOn(await getUserManager(), 'signinRedirect').mockImplementation(redirect);
  });

  await waitFor(() => expect(redirect).toHaveBeenCalledTimes(1));
  expect(redirect).toHaveBeenCalledWith({ state: { returnUrl: '/services/projects?tab=2' } });
  expect(screen.queryByText('Website redesign')).not.toBeInTheDocument();
});

it('sends the token with API requests', async () => {
  const tokens: (string | null)[] = [];
  server.use(http.get('http://localhost:3000/api/user-management/users/me', ({ request }) => {
    tokens.push(request.headers.get('Authorization'));
    return HttpResponse.json(db.user);
  }));
  await renderApp('/services/projects', signIn);

  expect(await screen.findByText('Website redesign')).toBeInTheDocument();
  expect(tokens[0]).toBe('Bearer token-123');
});

it('blocks pages the user has no permission for', async () => {
  db.user = { ...db.user, permissions: [] };
  await renderApp('/services/projects', signIn);
  expect(await screen.findByText('Unauthorized Access')).toBeInTheDocument();
});

it('shows an error instead of looping when login fails', async () => {
  const redirect = vi.fn().mockRejectedValue(new Error('Identity server unavailable'));
  await renderApp('/overview', async () => {
    vi.spyOn(await getUserManager(), 'signinRedirect').mockImplementation(redirect);
  });

  expect(await screen.findByRole('heading', { name: 'Sign-in failed' })).toBeInTheDocument();
  expect(redirect).toHaveBeenCalledTimes(1);
});
