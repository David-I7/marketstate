"use client";

<<<<<<< HEAD
import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { CoinIds, RelevantCoinListDataType } from "@/lib/coinGecko";
=======
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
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
<<<<<<< HEAD
    <HomeContext.Provider
      value={{ page, perPage, category, totalResults, paginatedCoins, coinIds }}
    >
=======
    <HomeContext.Provider value={useHomeContext(page, perPage, category)}>
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
