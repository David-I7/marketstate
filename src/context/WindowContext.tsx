"use client";
import { useState, createContext, ReactNode, useLayoutEffect } from "react";

type InitContextVal = 640 | 768 | 1024;

const initialContextValue: InitContextVal = 1024;

export const WindowContext = createContext<InitContextVal>(initialContextValue);

const useWindowContext = (initSize: InitContextVal) => {
  const [size, setSize] = useState<InitContextVal>(initSize);

  const handleResize = () => {
    if (window.innerWidth <= 640) {
      setSize(640);
    } else if (window.innerWidth > 640 && window.innerWidth <= 768) {
      setSize(768);
    } else {
      setSize(1024);
    }
  };

  useLayoutEffect(() => {
    handleResize();

    window.addEventListener("resize", handleResize);

    return window.removeEventListener("resize", handleResize);
  }, []);

  return size;
};

type WindowProviderProps = {
  children: ReactNode;
};

const WindowProvider = ({ children }: WindowProviderProps) => {
  return (
    <WindowContext.Provider value={useWindowContext(1024)}>
      {children}
    </WindowContext.Provider>
  );
};
export default WindowProvider;
