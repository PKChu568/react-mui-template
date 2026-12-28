import { usePermifyContext } from './PermifyContext';

export const usePermissions = () => {
  const { permissions, isLoading, isError } = usePermifyContext();

  const hasPermission = (requiredPermission: string | string[], requireAll: boolean = false): boolean => {
    if (!requiredPermission) return false;

    if (requiredPermission === '*:*') return true;

    if (Array.isArray(requiredPermission)) {
      if (requireAll) {
        return requiredPermission.every((perm) => permissions.includes(perm));
      }
      return requiredPermission.some((perm) => permissions.includes(perm));
    }

    return permissions.includes(requiredPermission);
  };

  return { hasPermission, permissions, isLoading, isError };
};
