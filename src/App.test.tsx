import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '@/Test/renderApp';

it('opens the overview without login', async () => {
  await renderApp('/');
  // The tablet and desktop sidebars are both in the page, and CSS shows one of them
  expect((await screen.findAllByText('Sample User')).length).toBeGreaterThan(0);
  expect(window.location.pathname).toBe('/overview');

  await userEvent.click(screen.getAllByRole('button', { name: 'Open user menu' })[0]);
  expect(await screen.findByRole('menuitem', { name: 'Account' })).toBeInTheDocument();
  expect(screen.queryByRole('menuitem', { name: 'Sign out' })).not.toBeInTheDocument();
});

it('sends the sign-in page home when login is off', async () => {
  await renderApp('/signin');
  await waitFor(() => expect(window.location.pathname).toBe('/overview'));
});

it('shows the not found page for unknown addresses', async () => {
  await renderApp('/nope');
  expect(await screen.findByText('404')).toBeInTheDocument();
});

it('switches the theme and remembers it', async () => {
  await renderApp('/settings/appearance');
  await userEvent.click(await screen.findByRole('button', { name: 'Switch to dark mode' }));
  expect(await screen.findByText('Theme: Dark')).toBeInTheDocument();
  expect(localStorage.getItem('themeMode')).toBe('dark');
});

it('shows notifications', async () => {
  await renderApp('/overview');
  await userEvent.click(await screen.findByRole('button', { name: 'Notifications' }));
  expect(await screen.findByText('The Paper Lighthouse was created')).toBeInTheDocument();
});
