import path from 'node:path'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'
import { DEFAULT_APP_NAME } from './src/Constants/AppName'

const src = (folder = '') => path.resolve(import.meta.dirname, 'src', folder)

export default defineConfig(({ mode }) => {
  const proxyTarget = loadEnv(mode, process.cwd(), 'DEV_').DEV_API_PROXY_TARGET
  const appName = loadEnv(mode, process.cwd(), 'VITE_').VITE_APP_NAME || DEFAULT_APP_NAME

  return {
    plugins: [
      react(),
      {
        // Fills the title in index.html, which Vite leaves as is when the variable is unset
        name: 'app-title',
        transformIndexHtml: {
          order: 'pre',
          handler: (html) => html.replace('%VITE_APP_NAME%', () => appName),
        },
      },
    ],
    server: {
      port: 3010, // Fixed, so the OIDC redirect URL doesn't break
      strictPort: true,
      proxy: proxyTarget
        ? { '/api': { target: proxyTarget, changeOrigin: true, secure: false, ws: true } }
        : undefined,
    },
    resolve: {
      alias: {
        '@common': src('Common'),
        '@constants': src('Constants'),
        '@features': src('Features'),
        '@layouts': src('Layouts'),
        '@routes': src('Routes'),
        '@': src(),
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/Test/setup.ts',
      restoreMocks: true,
      testTimeout: 15000,
      // Fixed values, so a developer's .env.local can't change test results
      env: {
        VITE_APP_NAME: 'Test App',
        VITE_BASE_URL: 'http://localhost:3000/api',
        VITE_AUTH_ENABLED: 'false',
      },
    },
  }
})
