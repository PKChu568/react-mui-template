import { createContext, useContext } from 'react';

export interface PermifyContextType {
  permissions: string[];
  isLoading: boolean;
  isError: boolean;
}

export const PermifyContext = createContext<PermifyContextType | undefined>(undefined);

export const usePermifyContext = () => {
  const context = useContext(PermifyContext);
  if (context === undefined) {
    throw new Error('usePermifyContext must be used within a PermifyProvider');
  }
  return context;
};
