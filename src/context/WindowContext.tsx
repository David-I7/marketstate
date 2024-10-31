"use client";
import { Children, createContext, ReactNode } from "react";

type InitContextVal = {
  small: boolean;
  medium: boolean;
  large: boolean;
};

const initialContextValue: InitContextVal = {
  small: false,
  medium: false,
  large: true,
};

const WindowContext = createContext<InitContextVal>(initialContextValue);

const useWindowContext = () => {};

type WindowProviderProps = {
  children: ReactNode;
};

// const WindowProvider = ({children} : WindowProviderProps) => {
//   return <WindowContext.Provider value={}>
//     {children}
//   </WindowContext.Provider>
// }
