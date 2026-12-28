import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it } from 'vitest';
import { db } from '@/Mocks/data';
import { renderApp } from '@/Test/renderApp';

it('follows the journey from services to a finished task', async () => {
  await renderApp('/services');
  await userEvent.click(await screen.findByRole('button', { name: 'View' }));
  await userEvent.click(await screen.findByText('Website redesign'));
  await userEvent.click(await screen.findByRole('tab', { name: 'TASKS' }));
  await userEvent.click(await screen.findByText('Draft the home page'));
  await userEvent.click(await screen.findByRole('button', { name: 'Mark as done' }));

  expect(await screen.findByRole('button', { name: 'Reopen' })).toBeInTheDocument();
  expect(db.tasks[0].status).toBe('Done');
  expect(window.location.pathname).toBe('/services/projects/1/tasks/1');
  // The breadcrumb shows the project's name instead of its ID
  expect(screen.getByText('Website redesign')).toBeInTheDocument();
});

it('checks the form, then creates a project', async () => {
  await renderApp('/services/projects');
  await screen.findByText('Website redesign');
  await userEvent.click(screen.getByRole('button', { name: 'Project' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Create' }));
  expect(await screen.findByText('Name is required')).toBeInTheDocument();

  await userEvent.type(screen.getByPlaceholderText('Enter project name'), 'New project');
  await userEvent.click(screen.getByRole('button', { name: 'Create' }));
  await waitFor(() => expect(db.projects.map((project) => project.projectName)).toContain('New project'));
  expect(await screen.findByText('New project')).toBeInTheDocument();
});

it('deletes the selected project', async () => {
  await renderApp('/services/projects');
  const row = (await screen.findByText('Mobile app')).closest('tr')!;
  await userEvent.click(within(row).getByRole('checkbox'));
  await userEvent.click(await screen.findByRole('button', { name: 'Delete (1)' }));
  await userEvent.click(await screen.findByRole('button', { name: 'Delete' }));
  await waitFor(() => expect(db.projects.map((project) => project.projectName)).toEqual(['Website redesign']));
});

it('asks before leaving a form with unsaved changes', async () => {
  await renderApp('/services/projects');
  await screen.findByText('Website redesign');
  await userEvent.click(screen.getByRole('button', { name: 'Project' }));
  await userEvent.type(await screen.findByPlaceholderText('Enter project name'), 'Draft');

  await userEvent.click(screen.getByText('Services', { selector: 'header *' }));
  expect(await screen.findByText('Discard Changes?')).toBeInTheDocument();
  expect(window.location.pathname).toBe('/services/projects');
});
