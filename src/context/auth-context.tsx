// import { createContext } from 'react';

// export const AuthContext = createContext({
//   isLoggedIn: false,
//   userId: null,
//   firstName: null,
//   lastName: null,
//   title: null,
//   srcLink: null,
//   token: null,
//   login: () => {},
//   logout: () => {}
// });
import { createContext } from "react";

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string | null;
  role: string;
  permissions: string[];
  jobTitle: string | null;
  profilePic: string | null;
};

export type AuthContextType = {
  isLoggedIn: boolean;
  token: string | null;
  user: User | null;
  login: (userData: User, authToken: string, expirationDate?: Date) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType>({
  isLoggedIn: false,
  token: null,
  user: null,
  login: () => {},
  logout: () => {},
});