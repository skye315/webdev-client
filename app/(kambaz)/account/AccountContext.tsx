"use client";

import axios from "axios";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import usersJson from "../database/users.json";
import * as client from "./client";

export type User = (typeof usersJson)[number];

type AccountContextValue = {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
};

const AccountContext = createContext<AccountContextValue | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const restoreCurrentUser = async () => {
      try {
        const user = await client.profile();
        if (active) setCurrentUser(user);
      } catch (error) {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          if (active) setCurrentUser(null);
        } else {
          console.error("Could not retrieve the current user:", error);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    void restoreCurrentUser();
    return () => {
      active = false;
    };
  }, []);

  return (
    <AccountContext.Provider value={{ currentUser, setCurrentUser }}>
      {!isLoading && children}
    </AccountContext.Provider>
  );
}

export function useAccountContext() {
  const value = useContext(AccountContext);
  if (!value) {
    throw new Error("useAccountContext must be used inside AccountProvider");
  }
  return value;
}