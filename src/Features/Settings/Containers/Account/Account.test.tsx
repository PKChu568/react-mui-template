import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { db } from '@/Mocks/data';
import { renderApp } from '@/Test/renderApp';

it('saves a new name from the account page', async () => {
  await renderApp('/overview');
  await userEvent.click((await screen.findAllByRole('button', { name: 'Open user menu' }))[0]);
  await userEvent.click(await screen.findByRole('menuitem', { name: 'Account' }));
  const firstName = await screen.findByRole('textbox', { name: 'First name' });
  expect(firstName).toHaveValue('Sample');
  expect(screen.getByRole('textbox', { name: 'Phone' })).toBeInTheDocument();
  expect(window.location.pathname).toBe('/settings/account');

  await userEvent.clear(firstName);
  await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
  expect(await screen.findByText('First name is required')).toBeInTheDocument();

  await userEvent.type(firstName, 'Renamed');
  await userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
  await waitFor(() => expect(db.user.firstName).toBe('Renamed'));
  // The sidebar shows the new name too
  await waitFor(() => expect(screen.getAllByText('Renamed User').length).toBeGreaterThan(1));
  expect(window.location.pathname).toBe('/settings/account');
});
