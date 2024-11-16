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

const useHomeContext = (page: number, perPage: number, category: string) => {
  return { page, perPage, category };
};

type HomeProviderProps = {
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
}: HomeProviderProps) => {
  return (
    <HomeContext.Provider value={useHomeContext(page, perPage, category)}>
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
