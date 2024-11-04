"use client";
import { useState, createContext, ReactNode, useLayoutEffect } from "react";

type InitContextVal = {
  page: string;
  perPage: string;
};

const initialContextValue: InitContextVal = {
  page: "1",
  perPage: "100",
};

export const HomeContext = createContext<InitContextVal>(initialContextValue);

type WindowProviderProps = {
  children: ReactNode;
  page: string;
  perPage: string;
};

const HomeProvider = ({ children, page, perPage }: WindowProviderProps) => {
  return (
    <HomeContext.Provider value={{ page, perPage }}>
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
