"use client";
import { createContext, ReactNode } from "react";

type InitContextVal = {
  page: number;
  perPage: number;
  category: string;
};

const initialContextValue: InitContextVal = {
  page: 1,
  perPage: 100,
  category: "",
};

export const HomeContext = createContext<InitContextVal>(initialContextValue);

type WindowProviderProps = {
  children: ReactNode;
  page: number;
  perPage: number;
  category: string;
};

const HomeProvider = ({
  children,
  page,
  perPage,
  category,
}: WindowProviderProps) => {
  return (
    <HomeContext.Provider value={{ page, perPage, category }}>
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
