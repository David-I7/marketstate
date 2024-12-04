"use client";
import React, { useReducer } from "react";
import CoinChart from "./CoinChart";
import { RelevantCoinData } from "@/lib/coinGecko";
import DataTypeTabs from "../tabs/DataTypeTabs";
import TimeframeTabs from "../tabs/TimeframeTabs";
import ChartTypeTabs from "../tabs/ChartTypeTabs";

export const ACTIONS = {
  change_data_type: "change_data_type",
  change_chart_type: "change_chart_type",
  change_timeframe: "change_timeframe",
} as const;
export type Action =
  | { name: "change_chart_type"; payload: { data: State["chartType"] } }
  | { name: "change_timeframe"; payload: { data: State["timeframe"] } }
  | { name: "change_data_type"; payload: { data: State["dataType"] } };

export type State = {
  dataType: "price" | "marketcap";
  timeframe: "24h" | "7d";
  chartType: "line" | "candlestick";
};

function reducer(state: State, action: Action): State {
  switch (action.name) {
    case ACTIONS.change_chart_type:
      return { ...state, chartType: action.payload.data };
    case ACTIONS.change_data_type:
      return { ...state, dataType: action.payload.data };
    case ACTIONS.change_timeframe:
      return { ...state, timeframe: action.payload.data };
  }
}

const CoinChartState = ({ coin }: { coin: RelevantCoinData }) => {
  const [state, dispatch] = useReducer(reducer, {
    dataType: "price",
    timeframe: "7d",
    chartType: "line",
  } as State);

  return (
    <>
      <div className="chart-controls">
        <div className="flex flex-wrap gap-2 mb-6">
          <DataTypeTabs state={state} dispatch={dispatch} />
          <div className="flex gap-2 justify-between flex-1">
            <TimeframeTabs state={state} dispatch={dispatch} />
            <ChartTypeTabs state={state} dispatch={dispatch} />
          </div>
        </div>
      </div>
      <CoinChart state={state} coin={coin} />
    </>
  );
};

export default CoinChartState;
