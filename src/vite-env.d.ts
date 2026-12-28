/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_NAME?: string;
  readonly VITE_BASE_URL?: string;
  readonly VITE_AUTH_ENABLED?: string;
  readonly VITE_AUTH_URL?: string;
  readonly VITE_CLIENT_ID?: string;
  readonly VITE_OIDC_SCOPES?: string;
  readonly VITE_USE_MOCKS?: string;
}
