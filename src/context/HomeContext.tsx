"use client";

import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { CoinIds, RelevantCoinListDataType } from "@/lib/coinGecko";
import { createContext, ReactNode } from "react";

type InitContextVal = {
  page: number;
  perPage: number;
  category: string;
  totalResults: number;
  paginatedCoins: RelevantCoinListDataType[];
  coinIds: CoinIds;
};

const initialContextValue: InitContextVal = {
  page: 1,
  perPage: 100,
  category: "",
  totalResults: DEFAULT_TOTAL_RESULTS,
  paginatedCoins: [],
  coinIds: {},
};

export const HomeContext = createContext<InitContextVal>(initialContextValue);

const useHomeContext = (page: number, perPage: number, category: string) => {
  return { page, perPage, category };
};

type HomeProviderProps = {
  children: ReactNode;
  page: number;
  perPage: number;
  category: string;
  totalResults: number;
  paginatedCoins: RelevantCoinListDataType[];
  coinIds: CoinIds;
};

const HomeProvider = ({
  children,
  page,
  perPage,
  category,
  totalResults,
  paginatedCoins,
  coinIds,
}: HomeProviderProps) => {
  return (
    <HomeContext.Provider
      value={{ page, perPage, category, totalResults, paginatedCoins, coinIds }}
    >
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
