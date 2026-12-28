import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { renderApp } from '@/Test/renderApp';

it('welcomes the user and opens the example library', async () => {
  await renderApp('/overview');
  expect(await screen.findByRole('heading', { name: 'Test App' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('link', { name: 'Open the example library' }));
  expect(window.location.pathname).toBe('/library');
});
