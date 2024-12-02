"use client";
import React from "react";
import Tab from "./Tab";
import type { Action, State } from "../coinChart/CoinChartState";
import LineChart from "@/components/icons/LineChart";
import Candlestick from "@/components/icons/Candlestick";

const ChartTypeTabs = ({
  state,
  dispatch,
}: {
  state: State;
  dispatch: React.ActionDispatch<[action: Action]>;
}) => {
  const handleClick = (chartType: typeof state.chartType) => {
    if (state.chartType === chartType) return;
    dispatch({ name: "change_chart_type", payload: { data: chartType } });
  };

  return (
    <div className="flex items-center gap-2 h-10 px-2 rounded bg-surface-container-normal">
      <Tab
        isSelected={state.chartType === "line"}
        label={<LineChart />}
        handleClick={() => handleClick("line")}
      />
      <Tab
        isSelected={state.chartType === "candlestick"}
        label={<Candlestick />}
        handleClick={() => handleClick("candlestick")}
      />
    </div>
  );
};

export default ChartTypeTabs;
