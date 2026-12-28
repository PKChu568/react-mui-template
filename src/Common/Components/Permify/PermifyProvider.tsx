import React, { useMemo } from 'react';
import { useGetCurrentUserQuery } from '@/Services/Users/UsersApi';
import { PermifyContext } from './PermifyContext';
import { useSession } from '@/Authentication/SessionContext';
import { PERMISSIONS } from '@/Constants/Permissions';

const ALL_PERMISSIONS: string[] = Object.values(PERMISSIONS);

export const PermifyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authEnabled, isAuthenticated } = useSession();
  const { data: user, isLoading, isError } = useGetCurrentUserQuery(undefined, {
    skip: !authEnabled || !isAuthenticated,
  });


  const contextValue = useMemo(() => ({
    // Without login there is no user to check, so everything is allowed
    permissions: authEnabled ? (user?.permissions ?? []) : ALL_PERMISSIONS,
    isLoading,
    isError,
  }), [authEnabled, user?.permissions, isLoading, isError]);

  return (
    <PermifyContext.Provider value={contextValue}>
      {children}
    </PermifyContext.Provider>
  );
};
