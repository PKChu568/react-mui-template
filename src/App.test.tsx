import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '@/Test/renderApp';

it('opens the overview without login', async () => {
  await renderApp('/');
  // The tablet and desktop sidebars are both in the page, and CSS shows one of them
  expect((await screen.findAllByText('Sample User')).length).toBeGreaterThan(0);
  expect(window.location.pathname).toBe('/overview');

  await userEvent.click(screen.getAllByRole('button', { name: 'Open user menu' })[0]);
  expect(await screen.findByRole('button', { name: 'View account' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Sign out' })).not.toBeInTheDocument();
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
  await renderApp('/settings');
  await userEvent.click(await screen.findByRole('button', { name: 'Switch to dark mode' }));
  expect(await screen.findByText('Theme: Dark')).toBeInTheDocument();
  expect(localStorage.getItem('themeMode')).toBe('dark');
});

it('finds a task with the global search', async () => {
  await renderApp('/overview');
  await userEvent.click(await screen.findByRole('button', { name: 'Search' }));
  const dialog = await screen.findByRole('dialog');
  await userEvent.type(within(dialog).getByPlaceholderText('Start Search...'), 'fonts');
  await userEvent.click(await within(dialog).findByText('Choose fonts', {}, { timeout: 3000 }));
  await waitFor(() => expect(window.location.pathname).toBe('/services/projects/1/tasks/2'));
});

it('shows notifications', async () => {
  await renderApp('/overview');
  await userEvent.click(await screen.findByRole('button', { name: 'Notifications' }));
  expect(await screen.findByText('Website redesign was created')).toBeInTheDocument();
});
