"use client";
<<<<<<< HEAD
import dynamic from "next/dynamic";
=======
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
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
<<<<<<< HEAD
  popupId: string;
=======
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
};

const InitSearchContext: InitSearchContextType = {
  searchInput: "",
  deferredSearchInput: "",
  setSearchInput: () => {},
<<<<<<< HEAD
  popupId: "search_box_popup",
=======
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
};

export const SearchContext =
  createContext<InitSearchContextType>(InitSearchContext);

const useSearchContext = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const deferredSearchInput = useDeferredValue(searchInput);
<<<<<<< HEAD
  const popupId = "search_box_popup";

  return { popupId, searchInput, deferredSearchInput, setSearchInput };
};

type SearchProviderProps = {
  children: React.JSX.Element;
};

const SearchState = dynamic(() => import("../layout/searchBar/SearchState"), {
  ssr: false,
});

export default function SearchProvider({ children }: SearchProviderProps) {
  return (
    <SearchContext.Provider value={useSearchContext()}>
      <SearchState>{children}</SearchState>
=======

  return { searchInput, deferredSearchInput, setSearchInput };
};

type SearchProviderProps = {
  children: ReactNode;
};

export default function SearchProvider({ children }: SearchProviderProps) {
  return (
    <SearchContext.Provider value={useSearchContext()}>
      {children}
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
    </SearchContext.Provider>
  );
}
