"use client";
import { createContext, ReactNode, useState } from "react";

type InitNavContextProps = {
  toggleVisibility: () => void;
  isVisible: boolean;
};

const InitNavProps: InitNavContextProps = {
  toggleVisibility: () => {},
  isVisible: false,
};

export const NavContext = createContext<InitNavContextProps>(InitNavProps);

const useNavContext = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return { isVisible, toggleVisibility };
};

type NavContextProviderPorps = {
  children: ReactNode;
};

export const NavContextProvider = ({ children }: NavContextProviderPorps) => {
  return (
    <NavContext.Provider value={useNavContext()}>
      {children}
    </NavContext.Provider>
  );
};
