import React, { useMemo } from 'react';
import { AuthProvider as ReactOidcProvider, useAuth } from 'react-oidc-context';
import { userManager } from './AuthConfig';
import { SessionContext, type Session } from './SessionContext';

type Props = { children?: React.ReactNode };

const OidcSession: React.FC<Props> = ({ children }) => {
  const { isAuthenticated, user, signoutRedirect } = useAuth();
  const profile = user?.profile;

  const session = useMemo<Session>(() => ({
    authEnabled: true,
    isAuthenticated,
    profile,
    signOut: () => signoutRedirect(),
  }), [isAuthenticated, profile, signoutRedirect]);

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
};

/** Adds login when it is switched on. Otherwise the app renders without it. */
export const AuthProvider: React.FC<Props> = ({ children }) => {
  if (!userManager) return <>{children}</>;

  return (
    <ReactOidcProvider userManager={userManager}>
      <OidcSession>{children}</OidcSession>
    </ReactOidcProvider>
  );
};

export default AuthProvider;
