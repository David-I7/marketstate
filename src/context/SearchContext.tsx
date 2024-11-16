"use client";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useDeferredValue,
  useState,
} from "react";

type InitSearchContextType = {
  searchInput: string;
  deferredSearchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
};

const InitSearchContext: InitSearchContextType = {
  searchInput: "",
  deferredSearchInput: "",
  setSearchInput: () => {},
};

export const SearchContext =
  createContext<InitSearchContextType>(InitSearchContext);

const useSearchContext = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const deferredSearchInput = useDeferredValue(searchInput);

  return { searchInput, deferredSearchInput, setSearchInput };
};

type SearchProviderProps = {
  children: ReactNode;
};

export default function SearchProvider({ children }: SearchProviderProps) {
  return (
    <SearchContext.Provider value={useSearchContext()}>
      {children}
    </SearchContext.Provider>
  );
}
