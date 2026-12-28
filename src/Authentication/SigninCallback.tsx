import React from 'react';
import { useAuth } from 'react-oidc-context';
import { Navigate } from 'react-router-dom';
import { userManager } from './AuthConfig';
import { AuthStatus } from './Components/AuthStatus';

const OidcCallback: React.FC = () => {
  const auth = useAuth();

  if (auth.isAuthenticated) {
    const state = auth.user?.state as { returnUrl?: string } | undefined;
    return <Navigate to={state?.returnUrl || '/'} replace />;
  }

  if (!auth.isLoading && !auth.activeNavigator) {
    return (
      <AuthStatus
        error={auth.error?.message ?? 'The sign-in response was missing or incomplete.'}
        onRetry={() => void auth.signinRedirect()}
      />
    );
  }

  return <AuthStatus />;
};

const SigninCallback: React.FC = () => (userManager ? <OidcCallback /> : <Navigate to="/" replace />);

export default SigninCallback;
