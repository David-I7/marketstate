"use client";
import {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useContext,
  useReducer,
} from "react";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table/cryptoTable";
import { WindowContext } from "@/context/WindowContext";
import useLocalStorage from "@/hooks/useLocalStorage";

export type ReducerState = {
  totalMetrics: number;
  initialMetrics: string[];
  initialLayout: string;
  virtualState: {
    selectedMetrics: string[];
    currentLayout: string;
  };
};

export type LocalStorageState = TableColumnState;

export const initLocalStoarageState: LocalStorageState = {
  currentPreset: "ALL",
  customOrder: [],
};

export const initReducerState: ReducerState = {
  totalMetrics: Object.keys(CRYPTO_TABLE_HEADINGS).length - 4,
  initialMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(4),
  virtualState: {
    selectedMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(4),
    currentLayout: "All",
  },
  initialLayout: "All",
};

export type InitContextState = {
  localStorage: [
    LocalStorageState,
    Dispatch<SetStateAction<LocalStorageState>>
  ];
  reducer: [ReducerState, DispatchCustomize];
};

export const dispatchReducer: DispatchCustomize = () => {};
export const dispatchLocalStorage: Dispatch<
  SetStateAction<LocalStorageState>
> = () => {};

export type DispatchCustomize = Dispatch<ACTIONS>;

export const InitContext = {
  localStorage: [initLocalStoarageState, dispatchLocalStorage],
  reducer: [initReducerState, dispatchReducer],
} as InitContextState;

export const CryptoTableContext = createContext(InitContext);

type CryptoTableProviderProps = {
  children: ReactNode;
  localStorageKey?: string;
};

export function getInitialState(
  actionName: ActionNames,
  customOrder: string[],
  customHeadingKeys: string[],
  tableHeadings: { [index: string]: string }
): ReducerState {
  const START = 4;

  const initialLayout =
    actionName === "ALL"
      ? "All"
      : actionName === "COMPACT"
      ? "Compact"
      : "Custom";

  const totalMetrics = Object.values(tableHeadings).length - 4;

  if (actionName === "COMPACT") {
    return {
      virtualState: {
        currentLayout: "Compact",
        selectedMetrics: customHeadingKeys.map((key) => tableHeadings[key]),
      },
      initialLayout,
      totalMetrics,

      initialMetrics: customHeadingKeys.map((key) => tableHeadings[key]),
    };
  }

  if (actionName === "ALL") {
    return {
      virtualState: {
        currentLayout: "All",
        selectedMetrics: Object.values(tableHeadings).slice(START),
      },
      initialLayout,
      totalMetrics,
      initialMetrics: Object.values(tableHeadings).slice(START),
    };
  }

  return {
    virtualState: {
      currentLayout: "Custom",
      selectedMetrics: customOrder,
    },
    initialLayout,
    totalMetrics,
    initialMetrics: customOrder,
  };
}
export function createNewState(
  state: ReducerState,
  actionName: ActionNames,
  setTableColumnState: Dispatch<SetStateAction<TableColumnState>>,
  customHeadingKeys: string[],
  tableHeadings: { [index: string]: string }
): ReducerState {
  const START = 4;

  if (actionName === "COMPACT") {
    setTableColumnState((prev) => ({
      currentPreset: "COMPACT",
      customOrder: prev.customOrder,
    }));

    return {
      virtualState: {
        currentLayout: "Compact",
        selectedMetrics: customHeadingKeys.map((key) => tableHeadings[key]),
      },
      initialLayout: "Compact",
      totalMetrics: state.totalMetrics,
      initialMetrics: customHeadingKeys.map((key) => tableHeadings[key]),
    };
  } else if (actionName === "ALL") {
    setTableColumnState((prev) => ({
      currentPreset: "ALL",
      customOrder: prev.customOrder,
    }));

    return {
      virtualState: {
        currentLayout: "All",
        selectedMetrics: Object.values(tableHeadings).slice(START),
      },
      initialLayout: "All",
      totalMetrics: state.totalMetrics,
      initialMetrics: Object.values(tableHeadings).slice(START),
    };
  }

  setTableColumnState((prev) => ({
    currentPreset: "CUSTOM",
    customOrder: state.virtualState.selectedMetrics,
  }));

  return {
    virtualState: {
      currentLayout: "Custom",
      selectedMetrics: state.virtualState.selectedMetrics,
    },
    initialLayout: "Custom",
    totalMetrics: state.totalMetrics,
    initialMetrics: state.virtualState.selectedMetrics,
  };
}
export function getDefaultState(
  state: ReducerState,
  presetName: "All" | "Compact" | "Custom",
  tableColumnState: TableColumnState,
  customHeadingKeys: string[],
  tableHeadings: { [index: string]: string }
): ReducerState {
  const START = 4;

  if (presetName === "All") {
    return {
      virtualState: {
        currentLayout: "All",
        selectedMetrics: Object.values(tableHeadings).slice(START),
      },
      initialLayout: state.initialLayout,
      totalMetrics: state.totalMetrics,
      initialMetrics: state.initialMetrics,
    };
  } else if (presetName === "Compact") {
    return {
      virtualState: {
        currentLayout: "Compact",
        selectedMetrics: customHeadingKeys.map((key) => tableHeadings[key]),
      },
      initialLayout: state.initialLayout,
      totalMetrics: state.totalMetrics,
      initialMetrics: state.initialMetrics,
    };
  }

  return {
    virtualState: {
      currentLayout: "Custom",
      selectedMetrics: tableColumnState.customOrder,
    },
    initialLayout: state.initialLayout,
    totalMetrics: state.totalMetrics,
    initialMetrics: state.initialMetrics,
  };
}

export type ACTIONS = {
  type: ActionNames;
  payload?: Payload;
};

export type Payload = {
  headingName?: string;
  updateType?: "ADD" | "DELETE" | "RESET" | "DEFAULTS" | "ORDER";
  presetName?: "All" | "Compact" | "Custom";
  newHeadingOrder?: string[];
  setTableColumnState?: Dispatch<SetStateAction<TableColumnState>>;
  tableColumnState?: TableColumnState;
  customHeadingKeys?: string[];
  tableHeadings?: { [index: string]: string };
};

export type ActionNames = "ALL" | "COMPACT" | "UPDATE_VIRTUAL" | "CUSTOM";

export const ACTION_NAMES = {
  COLUMNS_ALL: "ALL" as const,
  COLUMNS_COMPACT: "COMPACT" as const,
  COLUMNS_CUSTOM: "CUSTOM" as const,
  UPDATE: "UPDATE_VIRTUAL" as const,
};

export const CryptoCompactHeadingsKeys: string[] = [
  "24H%",
  "MARKETCAP",
  "LAST_7_DAYS",
];

export function reducer(state: ReducerState, action: ACTIONS) {
  switch (action.type) {
    case ACTION_NAMES.COLUMNS_ALL: {
      return createNewState(
        state,
        ACTION_NAMES.COLUMNS_ALL,
        action.payload!.setTableColumnState!,
        action.payload?.customHeadingKeys!,
        action.payload?.tableHeadings!
      );
    }
    case ACTION_NAMES.COLUMNS_COMPACT: {
      return createNewState(
        state,
        ACTION_NAMES.COLUMNS_COMPACT,
        action.payload!.setTableColumnState!,
        action.payload?.customHeadingKeys!,
        action.payload?.tableHeadings!
      );
    }
    case ACTION_NAMES.COLUMNS_CUSTOM: {
      return createNewState(
        state,
        ACTION_NAMES.COLUMNS_CUSTOM,
        action.payload!.setTableColumnState!,
        action.payload?.customHeadingKeys!,
        action.payload?.tableHeadings!
      );
    }
    case ACTION_NAMES.UPDATE: {
      switch (action.payload?.updateType) {
        case "ADD": {
          const newSelectedColumns = [
            ...state.virtualState.selectedMetrics,
            action.payload.headingName!,
          ];

          return {
            initialMetrics: state.initialMetrics,
            initialLayout: state.initialLayout,
            totalMetrics: state.totalMetrics,
            virtualState: {
              currentLayout: "New",
              selectedMetrics: newSelectedColumns,
            },
          };
        }
        case "DELETE": {
          const newSelectedColumns = state.virtualState.selectedMetrics.filter(
            (columnName) => columnName !== action.payload!.headingName!
          );
          return {
            initialMetrics: state.initialMetrics,
            initialLayout: state.initialLayout,
            totalMetrics: state.totalMetrics,
            virtualState: {
              currentLayout: "New",
              selectedMetrics: newSelectedColumns,
            },
          };
        }
        case "RESET": {
          return {
            virtualState: {
              currentLayout: state.initialLayout,
              selectedMetrics: state.initialMetrics,
            },
            initialLayout: state.initialLayout,
            totalMetrics: state.totalMetrics,
            initialMetrics: state.initialMetrics,
          };
        }
        case "DEFAULTS": {
          return getDefaultState(
            state,
            action.payload.presetName!,
            action.payload.tableColumnState!,
            action.payload?.customHeadingKeys!,
            action.payload?.tableHeadings!
          );
        }
        case "ORDER": {
          return {
            virtualState: {
              currentLayout: "New",
              selectedMetrics: action.payload.newHeadingOrder!,
            },
            initialLayout: state.initialLayout,
            totalMetrics: state.totalMetrics,
            initialMetrics: state.initialMetrics,
          };
        }
      }
    }
    default:
      return state;
  }
}

export type TableColumnState = {
  customOrder: string[];
  currentPreset: "ALL" | "CUSTOM" | "COMPACT";
};

const useCryptoTableContext = (localStorageKey?: string) => {
  const { size } = useContext(WindowContext);
  const initialDeviceSize =
    size === 640 ? ACTION_NAMES.COLUMNS_COMPACT : ACTION_NAMES.COLUMNS_ALL;
  const [tableColumnState, setTableColumnState] = useLocalStorage(
    localStorageKey ? localStorageKey : "custom_crypto_table",
    { customOrder: [], currentPreset: initialDeviceSize } as TableColumnState
  );
  const initialPreset = tableColumnState.currentPreset;

  const [state, dispatch] = useReducer(
    reducer,
    getInitialState(
      initialPreset,
      tableColumnState.customOrder,
      CryptoCompactHeadingsKeys,
      CRYPTO_TABLE_HEADINGS
    )
  );

  return {
    localStorage: [tableColumnState, setTableColumnState],
    reducer: [state, dispatch],
  } as InitContextState;
};

const CryptoTableProvider = ({
  children,
  localStorageKey,
}: CryptoTableProviderProps) => {
  return (
    <CryptoTableContext.Provider value={useCryptoTableContext(localStorageKey)}>
      {children}
    </CryptoTableContext.Provider>
  );
};

export default CryptoTableProvider;
