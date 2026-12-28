import { UserManager, WebStorageStateStore } from 'oidc-client-ts';
import { ENV } from '@/Constants/Env';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

export function getAuthConfig() {
  // Build the URLs from the current origin, so the whole sign-in flow stays on it
  const origin = window.location.origin;

  return {
    authority: ENV.authUrl,
    client_id: ENV.clientId,
    redirect_uri: `${origin}${MAIN_ROUTES.SIGNIN}`,
    post_logout_redirect_uri: origin,
    response_type: 'code',
    scope: ENV.oidcScopes,
    automaticSilentRenew: true,
    userStore: new WebStorageStateStore({ store: window.sessionStorage }),
  };
}

/** The OIDC client, or null when login is switched off. */
export const userManager = ENV.authEnabled ? new UserManager(getAuthConfig()) : null;
