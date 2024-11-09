"use client";
import {
  createContext,
  Dispatch,
  ReactNode,
  useContext,
  useReducer,
} from "react";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table";
import { WindowContext } from "@/context/WindowContext";

type InitContextState = {
  totalColumns: number;
  totalSelectedColumns: number;
  selectedColumnsNames: string[];
};

const initState: InitContextState = {
  totalColumns: Object.keys(CRYPTO_TABLE_HEADINGS).length - 4,
  totalSelectedColumns: Object.keys(CRYPTO_TABLE_HEADINGS).length - 4,
  selectedColumnsNames: Object.values(CRYPTO_TABLE_HEADINGS).slice(4),
};

const dispatch: Dispatch<ACTIONS> = () => {};

const InitContext = [initState, dispatch] as [
  InitContextState,
  Dispatch<ACTIONS>
];

export const CryptoTableContext =
  createContext<[InitContextState, Dispatch<ACTIONS>]>(InitContext);

type CryptoTableProviderProps = {
  children: ReactNode;
};

function getSelectedColumns(actionName: ActionNames) {
  const START = 4;
  const totalColumns = Object.values(CRYPTO_TABLE_HEADINGS).length - 4;

  if (actionName === "COMPACT") {
    const totalSelectedColumns = 3;
    return {
      totalColumns,
      totalSelectedColumns,
      selectedColumnsNames: [
        CRYPTO_TABLE_HEADINGS["24H%"],
        CRYPTO_TABLE_HEADINGS.MARKETCAP,
        CRYPTO_TABLE_HEADINGS.LAST_7_DAYS,
      ],
    };
  }

  const totalSelectedColumns = Object.values(CRYPTO_TABLE_HEADINGS).length - 4;
  return {
    totalColumns,
    totalSelectedColumns,
    selectedColumnsNames: Object.values(CRYPTO_TABLE_HEADINGS).slice(START),
  };
}

type ACTIONS = {
  type: ActionNames;
  payload?: string;
};

type ActionNames = "ALL" | "COMPACT";

const ACTION_NAMES = {
  COLUMNS_ALL: "ALL" as "ALL",
  COLUMNS_COMPACT: "COMPACT" as "COMPACT",
};

function reducer(state: InitContextState, action: ACTIONS) {
  switch (action.type) {
    case ACTION_NAMES.COLUMNS_ALL: {
      const { totalColumns, selectedColumnsNames, totalSelectedColumns } =
        getSelectedColumns(ACTION_NAMES.COLUMNS_ALL);

      return {
        totalColumns,
        selectedColumnsNames,
        totalSelectedColumns,
      };
    }
    case ACTION_NAMES.COLUMNS_COMPACT: {
      const { totalColumns, selectedColumnsNames, totalSelectedColumns } =
        getSelectedColumns(ACTION_NAMES.COLUMNS_COMPACT);

      return {
        totalColumns,
        selectedColumnsNames,
        totalSelectedColumns,
      };
    }
    default:
      return state;
  }
}

const useCryptoTableContext = () => {
  const deviceSize = useContext(WindowContext);
  const { totalColumns, totalSelectedColumns, selectedColumnsNames } =
    getSelectedColumns(
      deviceSize === 640
        ? ACTION_NAMES.COLUMNS_COMPACT
        : ACTION_NAMES.COLUMNS_ALL
    );
  const [state, dispatch] = useReducer(reducer, {
    totalColumns,
    totalSelectedColumns,
    selectedColumnsNames,
  } as InitContextState);

  return [state, dispatch] as [InitContextState, Dispatch<ACTIONS>];
};

const CryptoTableProvider = ({ children }: CryptoTableProviderProps) => {
  return (
    <CryptoTableContext.Provider value={useCryptoTableContext()}>
      {children}
    </CryptoTableContext.Provider>
  );
};

export default CryptoTableProvider;
