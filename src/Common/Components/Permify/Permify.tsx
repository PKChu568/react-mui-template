import React from 'react';
import { Navigate } from 'react-router-dom';
import { usePermissions } from './usePermissions';
import { MAIN_ROUTES } from '@/Constants/MainRoutes';

interface PermifyProps {
  permissions: string | string[];
  requireAll?: boolean;
  children: React.ReactNode;
  fallback?: React.ReactNode;
  redirect?: boolean;
}

export const Permify: React.FC<PermifyProps> = ({ 
  permissions, 
  requireAll = false, 
  children, 
  fallback = null,
  redirect = false
}) => {
  const { hasPermission, isLoading } = usePermissions();

  if (isLoading) {
    // Optionally return a loader or null while evaluating permissions
    return null;
  }

  const isAllowed = hasPermission(permissions, requireAll);

  if (!isAllowed && redirect) {
    return <Navigate to={MAIN_ROUTES.UNAUTHORIZED} replace />;
  }

  return <>{isAllowed ? children : fallback}</>;
};
