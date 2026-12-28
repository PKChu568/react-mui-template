import React, { useEffect, useRef } from 'react';
import { useAuth } from 'react-oidc-context';
import { useLocation } from 'react-router-dom';
import { userManager } from './AuthConfig';
import { AuthStatus } from './Components/AuthStatus';

type Props = { children: React.ReactNode };

const OidcGuard: React.FC<Props> = ({ children }) => {
  const { isLoading, isAuthenticated, activeNavigator, error, events, signinRedirect } = useAuth();
  const location = useLocation();
  const didRedirectRef = useRef(false);
  const returnUrl = location.pathname + location.search;

  useEffect(() => {
    if (isLoading || isAuthenticated || activeNavigator || error || didRedirectRef.current) return;
    didRedirectRef.current = true;
    void signinRedirect({ state: { returnUrl } });
  }, [isLoading, isAuthenticated, activeNavigator, error, signinRedirect, returnUrl]);

  // Sign in again when the token expires and could not be renewed
  useEffect(() => {
    return events.addAccessTokenExpired(() => {
      if (didRedirectRef.current) return;
      didRedirectRef.current = true;
      void signinRedirect({ state: { returnUrl } });
    });
  }, [events, signinRedirect, returnUrl]);

  if (isAuthenticated) return <>{children}</>;

  // Wait for the user here. Retrying automatically could loop forever.
  if (error) {
    return <AuthStatus error={error.message} onRetry={() => void signinRedirect({ state: { returnUrl } })} />;
  }

  return <AuthStatus />;
};

/** Sends signed-out users to the login page. Does nothing when login is off. */
export const RequireAuth: React.FC<Props> = ({ children }) =>
  userManager ? <OidcGuard>{children}</OidcGuard> : <>{children}</>;

export default RequireAuth;
