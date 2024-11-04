"use client";
import { useState, createContext, ReactNode, useLayoutEffect } from "react";

type InitContextVal = 640 | 768 | 1024;

const initialContextValue: InitContextVal = 1024;

export const WindowContext = createContext<InitContextVal>(initialContextValue);

const useWindowContext = (initSize: "mobile" | "tablet" | "pc") => {
  const [size, setSize] = useState<InitContextVal>(
    initSize === "mobile" ? 640 : initSize === "tablet" ? 768 : 1024
  );

  return size;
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
