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
import useLocalStorage from "@/hooks/useLocalStorage";

export type InitContextState = {
  totalMetrics: number;
  initialMetrics: string[];
  initialLayout: string;
  virtualState: {
    selectedMetrics: string[];
    currentLayout: string;
  };
};

const initState: InitContextState = {
  totalMetrics: Object.keys(CRYPTO_TABLE_HEADINGS).length - 4,
  initialMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(4),
  virtualState: {
    selectedMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(4),
    currentLayout: "All",
  },
  initialLayout: "All",
};

const dispatch: DispatchCustomize = () => {};

export type DispatchCustomize = Dispatch<ACTIONS>;

const InitContext = [initState, dispatch] as [
  InitContextState,
  Dispatch<ACTIONS>
];

export const CryptoTableContext =
  createContext<[InitContextState, Dispatch<ACTIONS>]>(InitContext);

type CryptoTableProviderProps = {
  children: ReactNode;
};

function getInitialState(actionName: ActionNames): InitContextState {
  const START = 4;
  const initialLayout = actionName === "ALL" ? "All" : "Compact";
  const totalMetrics = Object.values(CRYPTO_TABLE_HEADINGS).length - 4;

  if (actionName === "COMPACT") {
    return {
      virtualState: {
        currentLayout: "Compact",
        selectedMetrics: [
          CRYPTO_TABLE_HEADINGS["24H%"],
          CRYPTO_TABLE_HEADINGS.MARKETCAP,
          CRYPTO_TABLE_HEADINGS.LAST_7_DAYS,
        ],
      },
      initialLayout,
      totalMetrics,

      initialMetrics: [
        CRYPTO_TABLE_HEADINGS["24H%"],
        CRYPTO_TABLE_HEADINGS.MARKETCAP,
        CRYPTO_TABLE_HEADINGS.LAST_7_DAYS,
      ],
    };
  }

  return {
    virtualState: {
      currentLayout: "All",
      selectedMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(START),
    },
    initialLayout,
    totalMetrics,
    initialMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(START),
  };
}
function createNewState(
  state: InitContextState,
  actionName: ActionNames
): InitContextState {
  const START = 4;

  if (actionName === "COMPACT") {
    return {
      virtualState: {
        currentLayout: "Compact",
        selectedMetrics: [
          CRYPTO_TABLE_HEADINGS["24H%"],
          CRYPTO_TABLE_HEADINGS.MARKETCAP,
          CRYPTO_TABLE_HEADINGS.LAST_7_DAYS,
        ],
      },
      initialLayout: "Compact",
      totalMetrics: state.totalMetrics,
      initialMetrics: [
        CRYPTO_TABLE_HEADINGS["24H%"],
        CRYPTO_TABLE_HEADINGS.MARKETCAP,
        CRYPTO_TABLE_HEADINGS.LAST_7_DAYS,
      ],
    };
  } else if (actionName === "ALL") {
    return {
      virtualState: {
        currentLayout: "All",
        selectedMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(START),
      },
      initialLayout: "All",
      totalMetrics: state.totalMetrics,
      initialMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(START),
    };
  }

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
function getDefaultState(
  state: InitContextState,
  presetName: "All" | "Compact" | "Custom"
): InitContextState {
  const START = 4;

  if (presetName === "All") {
    return {
      virtualState: {
        currentLayout: "All",
        selectedMetrics: Object.values(CRYPTO_TABLE_HEADINGS).slice(START),
      },
      initialLayout: state.initialLayout,
      totalMetrics: state.totalMetrics,
      initialMetrics: state.initialMetrics,
    };
  } else if (presetName === "Compact") {
    return {
      virtualState: {
        currentLayout: "Compact",
        selectedMetrics: [
          CRYPTO_TABLE_HEADINGS["24H%"],
          CRYPTO_TABLE_HEADINGS.MARKETCAP,
          CRYPTO_TABLE_HEADINGS.LAST_7_DAYS,
        ],
      },
      initialLayout: state.initialLayout,
      totalMetrics: state.totalMetrics,
      initialMetrics: state.initialMetrics,
    };
  }

  return {
    virtualState: {
      currentLayout: "Custom",
      selectedMetrics: state.initialMetrics,
    },
    initialLayout: state.initialLayout,
    totalMetrics: state.totalMetrics,
    initialMetrics: state.initialMetrics,
  };
}

type ACTIONS = {
  type: ActionNames;
  payload?: Payload;
};

type Payload = {
  headingName?: string;
  updateType: "ADD" | "DELETE" | "RESET" | "DEFAULTS" | "ORDER";
  positionIndex?: number;
  presetName?: "All" | "Compact" | "Custom";
  newHeadingOrder?: string[];
};

type ActionNames = "ALL" | "COMPACT" | "UPDATE_VIRTUAL" | "CUSTOM";

export const ACTION_NAMES = {
  COLUMNS_ALL: "ALL" as "ALL",
  COLUMNS_COMPACT: "COMPACT" as "COMPACT",
  COLUMNS_CUSTOM: "CUSTOM" as "CUSTOM",
  UPDATE: "UPDATE_VIRTUAL" as "UPDATE_VIRTUAL",
};

function reducer(state: InitContextState, action: ACTIONS) {
  switch (action.type) {
    case ACTION_NAMES.COLUMNS_ALL: {
      return createNewState(state, ACTION_NAMES.COLUMNS_ALL);
    }
    case ACTION_NAMES.COLUMNS_COMPACT: {
      return createNewState(state, ACTION_NAMES.COLUMNS_COMPACT);
    }
    case ACTION_NAMES.COLUMNS_CUSTOM: {
      return createNewState(state, ACTION_NAMES.COLUMNS_CUSTOM);
    }
    case ACTION_NAMES.UPDATE: {
      switch (action.payload?.updateType) {
        case "ADD": {
          const newSelectedColumns = [
            ...state.virtualState.selectedMetrics.slice(
              0,
              action.payload.positionIndex
            ),
            action.payload.headingName!,
            ...state.virtualState.selectedMetrics.slice(
              action.payload.positionIndex
            ),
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
            (columnName) => columnName !== action.payload?.headingName!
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
          return getDefaultState(state, action.payload.presetName!);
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

const useCryptoTableContext = () => {
  const { size } = useContext(WindowContext);

  const [state, dispatch] = useReducer(
    reducer,
    getInitialState(
      size === 640 ? ACTION_NAMES.COLUMNS_COMPACT : ACTION_NAMES.COLUMNS_ALL
    ) as InitContextState
  );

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
