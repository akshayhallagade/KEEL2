import { Link, Outlet } from '@tanstack/react-router';
import { KeelMark } from '@keel/ui';
import { navItems } from './nav';
import { SyncStatus } from './SyncStatus';

export function AppShell() {
  return (
    <div className="min-h-dvh bg-bg text-body text-ink md:grid md:grid-cols-[var(--sidebar-width)_1fr]">
      <nav
        aria-label="Main"
        className="flex flex-col gap-7 border-b border-line bg-surface px-5 py-7 md:sticky md:top-0 md:h-dvh md:border-r md:border-b-0"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 text-ink no-underline"
          aria-label="KEEL home"
        >
          <KeelMark size={32} />
          <span className="font-display text-[18px] font-bold tracking-[0.12em]">KEEL</span>
        </Link>

        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                activeOptions={{ exact: item.to === '/' }}
                className="flex min-h-11 items-center rounded-control px-3 no-underline"
                inactiveProps={{ className: 'text-ink hover:bg-divider' }}
                activeProps={{
                  className: 'bg-accent-soft font-semibold text-accent-strong',
                  'aria-current': 'page',
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <SyncStatus className="md:mt-auto" />
      </nav>

      <main className="min-w-0 px-4 py-7 md:px-11 md:py-9">
        <Outlet />
      </main>
    </div>
  );
}
