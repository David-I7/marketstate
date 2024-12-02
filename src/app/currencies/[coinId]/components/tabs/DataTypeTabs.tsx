"use client";
import React from "react";
import Tab from "./Tab";
import type { Action, State } from "../coinChart/CoinChartState";

const DataTypeTabs = ({
  state,
  dispatch,
}: {
  state: State;
  dispatch: React.ActionDispatch<[action: Action]>;
}) => {
  const handleClick = (dataType: typeof state.dataType) => {
    if (state.dataType === dataType) return;
    dispatch({ name: "change_data_type", payload: { data: dataType } });
  };

  return (
    <div className="flex min-w-full md:min-w-[360px] items-center gap-2 h-10 px-2 rounded bg-surface-container-normal">
      <Tab
        isSelected={state.dataType === "price"}
        style={{ flex: 1 }}
        label="Price"
        handleClick={() => handleClick("price")}
      />
      <Tab
        isSelected={state.dataType === "marketcap"}
        style={{ flex: 1 }}
        label="Market Cap"
        handleClick={() => handleClick("marketcap")}
      />
    </div>
  );
};

export default DataTypeTabs;
