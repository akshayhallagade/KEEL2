import {
  createRootRoute,
  createRoute,
  createRouter,
  type RouterHistory,
} from '@tanstack/react-router';
import { AppShell } from './shell/AppShell';
import { TodayPage } from './today/TodayPage';
import { TodosPage } from './todos/TodosPage';
import { SchedulePage } from './schedule/SchedulePage';
import { RemindersPage } from './reminders/RemindersPage';
import { SettingsPage } from './settings/SettingsPage';

const rootRoute = createRootRoute({ component: AppShell });

const routeTree = rootRoute.addChildren([
  createRoute({ getParentRoute: () => rootRoute, path: '/', component: TodayPage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/todos', component: TodosPage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/schedule', component: SchedulePage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/reminders', component: RemindersPage }),
  createRoute({ getParentRoute: () => rootRoute, path: '/settings', component: SettingsPage }),
]);

export function createAppRouter(history?: RouterHistory) {
  return createRouter({ routeTree, history, defaultPreload: 'intent' });
}

export const router = createAppRouter();

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
