"use client";
import { useState, createContext, ReactNode } from "react";

type InitContextVal = {
  size: 640 | 768 | 1024;
  deviceType: "mobile" | "tablet" | "pc";
};

const initialContextValue: InitContextVal = {
  size: 1024,
  deviceType: "pc",
};

export const WindowContext = createContext<InitContextVal>(initialContextValue);

const useWindowContext = (initSize: "mobile" | "tablet" | "pc") => {
  const size =
    initSize === "mobile"
      ? (640 as 640)
      : initSize === "tablet"
      ? (768 as 768)
      : (1024 as 1024);

  const deviceType = initSize;

  return { size, deviceType };
};

type WindowProviderProps = {
  children: ReactNode;
  deviceType: "mobile" | "tablet" | "pc";
};

const WindowProvider = ({ children, deviceType }: WindowProviderProps) => {
  return (
    <WindowContext.Provider value={useWindowContext(deviceType)}>
      {children}
    </WindowContext.Provider>
  );
};
export default WindowProvider;
