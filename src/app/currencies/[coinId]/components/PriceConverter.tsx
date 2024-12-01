"use client";
import { RelevantCoinData } from "@/lib/coinGecko";
import React, { MouseEvent } from "react";

const ACTIONS = { target: "target", base: "base" } as const;

type Action = {
  name: keyof typeof ACTIONS;
  payload: { inputValue: string };
};

type ConversionDetails = {
  symbol: string;
  price: number;
  currentInputValue: string;
};

type State = {
  target: ConversionDetails;
  base: ConversionDetails;
};

function reducer(state: State, action: Action): State {
  switch (action.name) {
    case ACTIONS.base:
      const baseAmount = Number(action.payload);
      if (isNaN(baseAmount))
        return { ...state, base: { ...state.base, currentInputValue: "NaN" } };

      const targetValue = state.target.price * baseAmount;

      //edit this logic as to fixed will always return fixed 20 decimal digits which is not what we want

      return {
        target: { ...state.target, currentInputValue: targetValue.toFixed(20) },
        base: { ...state.base, currentInputValue: baseAmount.toFixed(20) },
      };
  }
}

const PriceConverter = ({ coin }: { coin: RelevantCoinData }) => {
  const handleFocusWithin = (e: MouseEvent) => {
    const input = e.currentTarget!.childNodes[0] as HTMLInputElement;
    input.focus();
  };

  return (
    <div className="border border-outline-normal rounded">
      <div
        onClick={(e) => handleFocusWithin(e)}
        className="h-10 gap-2 px-2 flex items-center focus-within:outline focus-within:outline-2 focus-within:outline-primary rounded"
      >
        <input
          className="flex-1 h-full outline-none bg-transparent [&::-webkit-inner-spin-button]:appearance-none"
          aria-expanded="true"
          role="combobox"
          type="number"
          name={coin.symbol}
        />
        <div>{coin.symbol.toUpperCase()}</div>
      </div>
      <hr className="border-outline-normal bg-outline-normal" />
      <div
        onClick={(e) => handleFocusWithin(e)}
        className="h-10 gap-2 px-2 flex items-center focus-within:outline focus-within:outline-2 focus-within:outline-primary rounded"
      >
        <input
          className="flex-1 h-full outline-none bg-transparent [&::-webkit-inner-spin-button]:appearance-none"
          aria-expanded="true"
          role="combobox"
          type="number"
          name={coin.symbol}
        />
        <div>USD</div>
      </div>
    </div>
  );
};

export default PriceConverter;
