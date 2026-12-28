import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { db } from '@/Mocks/data';
import { renderApp } from '@/Test/renderApp';

it('follows the journey from the library to a read chapter', async () => {
  await renderApp('/library');
  await userEvent.click(await screen.findByRole('link', { name: /Add books/ }));
  await userEvent.click(await screen.findByText('The Paper Lighthouse'));
  await userEvent.click(await screen.findByRole('tab', { name: 'Chapters' }));
  await userEvent.click(await screen.findByText('Arrival at the harbour'));
  await userEvent.click(await screen.findByRole('button', { name: 'Mark as read' }));

  expect(await screen.findByRole('button', { name: 'Mark as unread' })).toBeInTheDocument();
  expect(db.chapters[0].status).toBe('Read');
  expect(window.location.pathname).toBe('/library/books/1/chapters/1');
  // The breadcrumb shows the book's name instead of its ID
  expect(screen.getByText('The Paper Lighthouse')).toBeInTheDocument();
});

it('checks the form, then creates a book', async () => {
  await renderApp('/library/books');
  await screen.findByText('The Paper Lighthouse');
  await userEvent.click(screen.getByRole('button', { name: 'Book' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Create' }));
  expect(await screen.findByText('Name is required')).toBeInTheDocument();

  await userEvent.type(screen.getByPlaceholderText('Enter book name'), 'New book');
  await userEvent.click(screen.getByRole('button', { name: 'Create' }));
  await waitFor(() => expect(db.books.map((book) => book.bookName)).toContain('New book'));
  expect(await screen.findByText('New book')).toBeInTheDocument();
});

it('deletes the selected book', async () => {
  await renderApp('/library/books');
  const row = (await screen.findByText('Field Notes on Clouds')).closest('tr')!;
  await userEvent.click(within(row).getByRole('checkbox'));
  await userEvent.click(await screen.findByRole('button', { name: 'Delete (1)' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Delete' }));
  await waitFor(() => expect(db.books.map((book) => book.bookName)).toEqual(['The Paper Lighthouse']));
});

it('asks before leaving a form with unsaved changes', async () => {
  await renderApp('/library/books');
  await screen.findByText('The Paper Lighthouse');
  await userEvent.click(screen.getByRole('button', { name: 'Book' }));
  await userEvent.type(await screen.findByPlaceholderText('Enter book name'), 'Draft');

  await userEvent.click(screen.getByText('Library', { selector: 'header *' }));
  expect(await screen.findByText('Discard Changes?')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/library/books');
});
