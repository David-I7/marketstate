"use client";
import SearchBarSkeleton from "@/components/skeleton/SearchBarSkeleton";
import dynamic from "next/dynamic";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  Suspense,
  useDeferredValue,
  useState,
} from "react";

type InitSearchContextType = {
  searchInput: string;
  deferredSearchInput: string;
  setSearchInput: Dispatch<SetStateAction<string>>;
  popupId: string;
};

const InitSearchContext: InitSearchContextType = {
  searchInput: "",
  deferredSearchInput: "",
  setSearchInput: () => {},
  popupId: "search_box_popup",
};

export const SearchContext =
  createContext<InitSearchContextType>(InitSearchContext);

const useSearchContext = () => {
  const [searchInput, setSearchInput] = useState<string>("");
  const deferredSearchInput = useDeferredValue(searchInput);
  const popupId = "search_box_popup";

  return { popupId, searchInput, deferredSearchInput, setSearchInput };
};

type SearchProviderProps = {
  children: React.JSX.Element;
};

const SearchState = dynamic(() => import("../layout/searchBar/SearchState"), {
  ssr: false,
  loading: () => <SearchBarSkeleton />,
});

export default function SearchProvider({ children }: SearchProviderProps) {
  return (
    <SearchContext.Provider value={useSearchContext()}>
      <SearchState>{children}</SearchState>
    </SearchContext.Provider>
  );
}
