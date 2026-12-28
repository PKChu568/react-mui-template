import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { vi } from 'vitest';

/**
 * Opens the whole app at the given path. Modules are loaded again each time, so
 * every test gets a fresh store and router and picks up its own settings.
 */
export async function renderApp(path = '/', beforeRender?: () => Promise<void>) {
  vi.resetModules();
  window.history.pushState(null, '', path);

  const { store } = await import('@/Store/store');
  const { default: AuthProvider } = await import('@/Authentication/AuthProvider');
  const { PermifyProvider } = await import('@/Common/Components/Permify');
  const { default: App } = await import('@/App');
  await beforeRender?.();

  render(
    <Provider store={store}>
      <AuthProvider>
        <PermifyProvider>
          <App />
        </PermifyProvider>
      </AuthProvider>
    </Provider>,
  );
}
