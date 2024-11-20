"use client";
import { EXCHANGE_TABLE_HEADINGS } from "@/data/table/exchangeTable";
import type {
  TableColumnState,
  InitContextState,
} from "@/app/context/CryptoTableContext";
import {
  InitContext,
  ACTION_NAMES,
  reducer,
  getInitialState,
} from "@/app/context/CryptoTableContext";
import { createContext, ReactNode, useContext, useReducer } from "react";
import { WindowContext } from "@/context/WindowContext";
import useLocalStorage from "@/hooks/useLocalStorage";

export const ExchangeContext = createContext<InitContextState>(InitContext);

export const ExchangeCompactHeadingsKeys: string[] = ["SPOT_VOLUME_24H"];

const useExchangeContext = (): InitContextState => {
  const { size } = useContext(WindowContext);
  const initialDeviceSize =
    size === 640 ? ACTION_NAMES.COLUMNS_COMPACT : ACTION_NAMES.COLUMNS_ALL;
  const [tableColumnState, setTableColumnState] = useLocalStorage(
    "custom_exchange_table",
    { customOrder: [], currentPreset: initialDeviceSize } as TableColumnState
  );
  const initialPreset = tableColumnState.currentPreset;

  const [state, dispatch] = useReducer(
    reducer,
    getInitialState(
      initialPreset,
      tableColumnState.customOrder,
      ExchangeCompactHeadingsKeys,
      EXCHANGE_TABLE_HEADINGS
    )
  );

  return {
    localStorage: [tableColumnState, setTableColumnState],
    reducer: [state, dispatch],
  } as InitContextState;
};

type ExchangeContextProviderProps = {
  children: ReactNode;
};

export const ExchangeContextProvider = ({
  children,
}: ExchangeContextProviderProps) => {
  return (
    <ExchangeContext.Provider value={useExchangeContext()}>
      {children}
    </ExchangeContext.Provider>
  );
};
