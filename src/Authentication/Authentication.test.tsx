import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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
  await renderApp('/library/books?tab=2', async () => {
    vi.spyOn(await getUserManager(), 'signinRedirect').mockImplementation(redirect);
  });

  await waitFor(() => expect(redirect).toHaveBeenCalledTimes(1));
  expect(redirect).toHaveBeenCalledWith({ state: { returnUrl: '/library/books?tab=2' } });
  expect(screen.queryByText('The Paper Lighthouse')).not.toBeInTheDocument();
});

it('sends the token with API requests', async () => {
  const tokens: (string | null)[] = [];
  server.use(http.get('http://localhost:3000/api/user-management/users/me', ({ request }) => {
    tokens.push(request.headers.get('Authorization'));
    return HttpResponse.json(db.user);
  }));
  await renderApp('/library/books', signIn);

  expect(await screen.findByText('The Paper Lighthouse')).toBeInTheDocument();
  expect(tokens[0]).toBe('Bearer token-123');
});

it('signs out from the user menu', async () => {
  const signOut = vi.fn().mockResolvedValue(undefined);
  await renderApp('/overview', async () => {
    await signIn();
    vi.spyOn(await getUserManager(), 'signoutRedirect').mockImplementation(signOut);
  });

  await userEvent.click((await screen.findAllByRole('button', { name: 'Open user menu' }))[0]);
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Sign out' }));
  await waitFor(() => expect(signOut).toHaveBeenCalledTimes(1));
});

it('opens the account page without any permission', async () => {
  db.user = { ...db.user, permissions: [] };
  await renderApp('/settings', signIn);
  expect(await screen.findByRole('heading', { name: 'Account' })).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Appearance' })).not.toBeInTheDocument();
});

it('blocks pages the user has no permission for', async () => {
  db.user = { ...db.user, permissions: [] };
  await renderApp('/library/books', signIn);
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
