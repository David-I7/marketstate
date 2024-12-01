"use client";
import React from "react";
import Tab from "./Tab";
import type { Action, State } from "../coinChart/CoinChartState";

const TimeframeTabs = ({
  state,
  dispatch,
}: {
  state: State;
  dispatch: React.ActionDispatch<[action: Action]>;
}) => {
  const handleClick = (timeframe: typeof state.timeframe) => {
    if (state.timeframe === timeframe) return;
    dispatch({ name: "change_timeframe", payload: { data: timeframe } });
  };

  return (
    <div className="flex items-center gap-2 h-10 px-2 rounded bg-surface-container-normal">
      <Tab
        isSelected={state.timeframe === "24h"}
        label="24h"
        handleClick={() => handleClick("24h")}
      />
      <Tab
        isSelected={state.timeframe === "7d"}
        label="7d"
        handleClick={() => handleClick("7d")}
      />
    </div>
  );
};

export default TimeframeTabs;
