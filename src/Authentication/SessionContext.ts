import { createContext, useContext } from 'react';

export interface Session {
  /** False when the app runs without login. */
  authEnabled: boolean;
  isAuthenticated: boolean;
  profile?: { name?: string; email?: string };
  signOut: () => Promise<void>;
}

export const SessionContext = createContext<Session>({
  authEnabled: false,
  isAuthenticated: false,
  signOut: async () => { },
});

/** Use this instead of useAuth, which only works when login is on. */
export const useSession = () => useContext(SessionContext);
