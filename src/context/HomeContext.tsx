"use client";

import { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import { CoinIds, RelevantCoinListDataType } from "@/lib/coinGecko";
import { createContext, ReactNode } from "react";

type InitContextVal = {
  category: string;
  coinList: RelevantCoinListDataType[];
  coinIds: CoinIds;
};

const initialContextValue: InitContextVal = {
  category: "",
  coinList: [],
  coinIds: {},
};

export const HomeContext = createContext<InitContextVal>(initialContextValue);

type HomeProviderProps = {
  children: ReactNode;
  category: string;
  coinList: RelevantCoinListDataType[];
  coinIds: CoinIds;
};

const HomeProvider = ({
  children,
  coinList,
  coinIds,
  category,
}: HomeProviderProps) => {
  return (
    <HomeContext.Provider value={{ coinList, coinIds, category }}>
      {children}
    </HomeContext.Provider>
  );
};
export default HomeProvider;
