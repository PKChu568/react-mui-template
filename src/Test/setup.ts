import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterAll, afterEach, beforeAll, vi } from 'vitest';
import { resetDb } from '@/Mocks/data';
import { server } from '@/Mocks/server';

// jsdom has no IndexedDB, where profile pictures are cached
vi.mock('@/Services/Cache/UserAvatarCache', () => ({
  getAvatarFromCache: async () => undefined,
  saveAvatarToCache: async () => { },
  deleteAvatarFromCache: async () => { },
}));

// jsdom has no media queries, so tests use the desktop layout
window.matchMedia = (query: string) => ({
  matches: query.includes('min-width'),
  media: query,
  onchange: null,
  addEventListener: () => { },
  removeEventListener: () => { },
  addListener: () => { },
  removeListener: () => { },
  dispatchEvent: () => false,
});

// jsdom doesn't lay out pages, so there are no size changes to report
window.ResizeObserver = class {
  observe() { }
  unobserve() { }
  disconnect() { }
};

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

afterEach(() => {
  cleanup();
  server.resetHandlers();
  resetDb();
  localStorage.clear();
  sessionStorage.clear();
  vi.unstubAllEnvs();
});

afterAll(() => server.close());
