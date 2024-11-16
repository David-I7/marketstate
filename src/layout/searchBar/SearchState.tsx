"use client";
import React, { ReactElement, useEffect, useReducer } from "react";
import SearchButton from "./SearchButton";
import SearchBar from "./SearchBar";
import { useWindowSizeSsrFalse } from "@/hooks/useWindowSize";

type SearchBarState = {
  searchBarIsVisible: boolean;
  searchBarHasFocus: boolean;
};

export type SearchBarStateActions =
  | "FOCUS_POPUP"
  | "BLUR_POPUP"
  | "SHOW_SEARCHBAR"
  | "HIDE_SEARCH_BTN"
  | "SHOW_SEARCH_BTN"
  | "CLOSE_SEARCHBAR";

function reducer(
  state: SearchBarState,
  actions: SearchBarStateActions
): SearchBarState {
  switch (actions) {
    case "SHOW_SEARCHBAR": {
      return {
        searchBarIsVisible: true,
        searchBarHasFocus: true,
      };
    }
    case "CLOSE_SEARCHBAR": {
      return {
        searchBarIsVisible: false,
        searchBarHasFocus: false,
      };
    }
    case "SHOW_SEARCH_BTN": {
      return {
        searchBarIsVisible: state.searchBarHasFocus ? true : false,
        searchBarHasFocus: state.searchBarHasFocus,
      };
    }
    case "HIDE_SEARCH_BTN": {
      return {
        searchBarIsVisible: true,
        searchBarHasFocus: state.searchBarHasFocus,
      };
    }
    case "BLUR_POPUP": {
      return {
        searchBarIsVisible: true,
        searchBarHasFocus: false,
      };
    }
    case "FOCUS_POPUP": {
      return {
        searchBarIsVisible: true,
        searchBarHasFocus: true,
      };
    }
    default:
      return state;
  }
}

type SearchStateProps = {
  children: ReactElement;
};

const SearchState = ({ children }: SearchStateProps) => {
  const isSmallRange = useWindowSizeSsrFalse(640, 0);
  const [state, dispatch] = useReducer(reducer, {
    searchBarIsVisible: isSmallRange ? false : true,
    searchBarHasFocus: false,
  });

  useEffect(() => {
    if (isSmallRange) {
      dispatch("SHOW_SEARCH_BTN");
    } else {
      dispatch("HIDE_SEARCH_BTN");
    }
  }, [isSmallRange]);

  return (
    <div
      className={`${
        state.searchBarIsVisible
          ? "min-w-full -order-1 mr-10 sm:min-w-[auto] sm:order-[0] sm:mr-0"
          : ""
      } flex justify-end flex-1 sm:px-4 max-w-[600px]`}
    >
      <SearchButton
        searchBarIsOpen={state.searchBarIsVisible}
        togglesearchBarIsOpen={dispatch}
      >
        <SearchBar
          searchIsFocused={state.searchBarHasFocus}
          toggleSearchBar={dispatch}
        >
          {children}
        </SearchBar>
      </SearchButton>
    </div>
  );
};

export default SearchState;
