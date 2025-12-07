import { createContext, useContext, type PropsWithChildren } from "react";
import { useLoaderData, type LoaderFunction } from "react-router";

import { me, type User } from "../api/user";

interface LoaderData {
  user: User;
}

const Context = createContext<User | null>(null);

export const UserProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const { user } = useLoaderData<LoaderData>();

  return <Context.Provider value={user}>{children}</Context.Provider>;
};

export const useUser = () => {
  const context = useContext(Context);

  if (!context) {
    throw new Error("Set user context");
  }

  return context;
};

export const userLoader: LoaderFunction<LoaderData> = async () => {
  const user = await me();

  return {
    user,
  };
};
