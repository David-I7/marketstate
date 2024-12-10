"use client";
import { RelevantCoinData } from "@/lib/coinGecko";
import React, { MouseEvent, useReducer } from "react";
import PriceConverterDropdown from "./PriceConverterDropdown";

const ACTIONS = {
  target: "target",
  base: "base",
  changeTarget: "changeTarget",
} as const;

export type Action = {
  name: keyof typeof ACTIONS;
  payload: {
    inputValue?: string;
    newTarget?: { symbol: string; price: number };
  };
};

type ConversionDetails = {
  symbol: string;
  price: number;
  currentInputValue: string;
};

export type State = {
  target: { currentInputValue: string; symbol: string };
  base: ConversionDetails;
};

function reducer(state: State, action: Action): State {
  switch (action.name) {
    case ACTIONS.base: {
      const baseAmount = Number(action.payload.inputValue);
      if (isNaN(baseAmount))
        return { ...state, base: { ...state.base, currentInputValue: "NaN" } };

      if (action.payload.inputValue === "") {
        return {
          target: { ...state.target, currentInputValue: "0" },
          base: { ...state.base, currentInputValue: "" },
        };
      }

      const newBaseInputValue = toFixedString(action.payload.inputValue!);
      if (!newBaseInputValue) return state;

      const targetValue = state.base.price * baseAmount;
      const newTargetInputValue = toFixedString(targetValue);

      if (!newTargetInputValue) return state;

      return {
        target: { ...state.target, currentInputValue: newTargetInputValue },
        base: { ...state.base, currentInputValue: newBaseInputValue },
      };
    }
    case ACTIONS.target: {
      const targetAmount = Number(action.payload.inputValue);
      if (isNaN(targetAmount))
        return {
          ...state,
          target: { ...state.target, currentInputValue: "NaN" },
        };

      if (action.payload.inputValue === "") {
        return {
          target: { ...state.target, currentInputValue: "" },
          base: { ...state.base, currentInputValue: "0" },
        };
      }

      const newTargetInputValue = toFixedString(action.payload.inputValue!);
      if (!newTargetInputValue) return state;

      const baseValue = targetAmount / state.base.price;
      const newBaseInputValue = toFixedString(baseValue);

      if (!newBaseInputValue) return state;

      return {
        target: { ...state.target, currentInputValue: newTargetInputValue },
        base: { ...state.base, currentInputValue: newBaseInputValue },
      };
    }
    case ACTIONS.changeTarget: {
      const newTarget = action.payload.newTarget!;

      return {
        target: {
          symbol: newTarget.symbol,
          currentInputValue: newTarget.price.toString(),
        },
        base: {
          price: newTarget.price,
          currentInputValue: "1",
          symbol: "BTC",
        },
      };
    }
  }
}

function toFixedString(currency: string | number): string | undefined {
  //return undefined if currency is out of bounds => use prev value
  const currencyNumber = Number(currency);
  if (currencyNumber > 0 && currencyNumber < 9e-6) {
    //9e-6 (=) 9 * 1 / 10 ^ 6 which is the max decimal notation before return e notation
    const numberOfDecimals = currencyNumber.toString().length - 2; // subtract 0. from length
    return currencyNumber.toFixed(numberOfDecimals);
  } else if (currencyNumber < 0 && currencyNumber > -9e-6) {
    const numberOfDecimals = currencyNumber.toString().length - 2;
    return currencyNumber.toFixed(numberOfDecimals);
  } else if (currencyNumber > 9e20) {
    return undefined;
  } else if (currencyNumber < -9e20) {
    return undefined;
  } else {
    if (typeof currency === "number") return currency.toString();
    return currency;
  }
}

const PriceConverter = ({ coin }: { coin: RelevantCoinData }) => {
  const [state, dispatch] = useReducer(reducer, {
    target: {
      currentInputValue: coin.market_data.current_price.usd.toString(),
      symbol: "USD",
    },
    base: {
      currentInputValue: "1",
      price: coin.market_data.current_price.usd,
      symbol: coin.symbol.toUpperCase(),
    },
  } as State);

  const handleFocusWithin = (e: MouseEvent) => {
    if (e.target === e.currentTarget) {
      const input = e.currentTarget!.childNodes[0] as HTMLInputElement;
      input.focus();
    }
  };

  return (
    <div className="border border-outline-normal rounded">
      <div
        onClick={(e) => handleFocusWithin(e)}
        className="h-10 gap-2 px-2 flex items-center focus-within:outline focus-within:outline-2 focus-within:outline-primary rounded"
      >
        <input
          className="flex-1 h-full outline-none bg-transparent [&::-webkit-inner-spin-button]:appearance-none font-body-s"
          aria-controls="target_input"
          aria-expanded={true}
          role="combobox"
          type="number"
          onChange={(e) =>
            dispatch({
              name: ACTIONS.base,
              payload: { inputValue: e.target.value },
            })
          }
          id="base_price_converter_input"
          value={state.base.currentInputValue}
          name={coin.symbol}
        />
        <div
          onClick={(e) => handleFocusWithin(e)}
          className="font-medium font-body-s"
        >
          {coin.symbol.toUpperCase()}
        </div>
      </div>
      <hr className="border-outline-normal bg-outline-normal" />
      <div className="h-10 gap-2 px-2 flex items-center focus-within:outline focus-within:outline-2 focus-within:outline-primary rounded">
        <input
          className="flex-1 h-full outline-none bg-transparent [&::-webkit-inner-spin-button]:appearance-none font-body-s"
          aria-controls="base_input"
          aria-expanded={true}
          role="combobox"
          type="number"
          id="target_price_converter_input"
          onChange={(e) =>
            dispatch({
              name: ACTIONS.target,
              payload: { inputValue: e.target.value },
            })
          }
          value={state.target.currentInputValue}
          name={coin.symbol}
        />
        <PriceConverterDropdown
          conversionOptions={coin.market_data.current_price}
          state={state}
          dispatch={dispatch}
        />
      </div>
    </div>
  );
};

export default PriceConverter;
