import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryHistory } from '@tanstack/react-router';
import { createAppRouter } from '../router';

function renderAt(path: string) {
  const router = createAppRouter(createMemoryHistory({ initialEntries: [path] }));
  render(<RouterProvider router={router} />);
}

describe('AppShell', () => {
  it('renders the sidebar nav, the active page and the sync status line', async () => {
    renderAt('/todos');

    expect(await screen.findByRole('heading', { level: 1, name: 'Todos' })).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Main' });
    for (const label of ['Today', 'Todos', 'Schedule', 'Reminders', 'Settings']) {
      expect(nav).toHaveTextContent(label);
    }
    expect(screen.getByRole('link', { name: 'Todos' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Today' })).not.toHaveAttribute('aria-current');
    expect(screen.getByRole('status')).toHaveTextContent('Saved on this device');
  });
});
