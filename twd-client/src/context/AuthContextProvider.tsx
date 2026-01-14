import { createContext, useContext, type ActionDispatch } from 'react';

export interface User {
  userId: string | null | undefined,
  userEmail: string | null | undefined,
}

export type Token = string | null | undefined;

export interface AuthObjType {
  user: User,
  token: Token,
  loggedin?: boolean,
}

export interface ActionType {
  type: string,
  payload?: AuthObjType
}

export interface AuthContextType {
  user: User,
  token: Token,
  loggedin?: boolean,
  dispatch: ActionDispatch<[action: ActionType]>;
}

// Initial state object in createContext
export const AuthContext = createContext<AuthContextType | undefined>({
  user: {userId: null, userEmail: null},
  token: null,
  loggedin: false,
  dispatch: () => {}
});

export function useAuth() {
  return useContext(AuthContext);
}
