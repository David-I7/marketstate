"use client";
import { createContext, ReactNode } from "react";

type InitContextVal = {
  page: number;
  perPage: number;
};

const initialContextValue: InitContextVal = {
  page: 1,
  perPage: 100,
};

export const HomeContext = createContext<InitContextVal>(initialContextValue);

type WindowProviderProps = {
  children: ReactNode;
  page: number;
  perPage: number;
};

const HomeProvider = ({ children, page, perPage }: WindowProviderProps) => {
  return (
    <HomeContext.Provider value={{ page, perPage }}>
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
