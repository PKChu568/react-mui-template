import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '@/Test/renderApp';

it('opens by shortcut and goes to the picked result', async () => {
  await renderApp('/overview');
  await screen.findByRole('button', { name: 'Search' });
  await userEvent.keyboard('{Control>}k{/Control}');
  const dialog = await screen.findByRole('dialog', { name: 'Search' });
  await userEvent.type(within(dialog).getByRole('combobox'), 'lamp');
  await within(dialog).findByRole('option', { name: /The lamp room/ }, { timeout: 3000 });
  await userEvent.keyboard('{Enter}');
  await waitFor(() => expect(window.location.pathname).toBe('/library/books/1/chapters/2'));
});
