import DropDown from "@/components/buttons/DropDown";
import React, { Suspense, useDeferredValue, useMemo, useState } from "react";
import { Action, State } from "./PriceConverter";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import { lazy } from "react";
import ScrimFallback from "@/app/components/highlights/ScrimFallback";
import { RelevantCoinData } from "@/lib/coinGecko";
import currencyToCountryMap, { cryptoImgSrc } from "@/data/currencies";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";

const ConverterOptionsBottomSheet = lazy(
  () => import("./ConverterOptionsBottomSheet")
);
const ConverterOptionsDialog = lazy(() => import("./ConverterOptionsDialog"));

const PriceConverterDropdown = ({
  state,
  dispatch,
  conversionOptions,
}: {
  state: State;
  dispatch: React.ActionDispatch<[action: Action]>;
  conversionOptions: RelevantCoinData["market_data"]["current_price"];
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [searchInput, setSearchInput] = useState<string>("");
  const deferredSearchInput = useDeferredValue(searchInput);
  const currencyTypes = useMemo(
    () => getCurrencyTypes(conversionOptions),
    [conversionOptions]
  );

  const filteredCurrencyTypes = useMemo(() => {
    if (deferredSearchInput.length) {
      return {
        fiats: currencyTypes.fiats.filter((fiat) =>
          fiat.symbol.includes(deferredSearchInput.toLowerCase())
        ),
        cryptos: currencyTypes.cryptos.filter((crypto) =>
          crypto.symbol.includes(deferredSearchInput.toLowerCase())
        ),
      };
    } else {
      return currencyTypes;
    }
  }, [deferredSearchInput, currencyTypes]);

  const toggleVisibility = () => {
    setIsOpen(!isOpen);

    const targetPriceConverterInput = document.getElementById(
      "target_price_converter_input"
    )!;
    const basePriceConverterInput = document.getElementById(
      "base_price_converter_input"
    )!;
    console.log(targetPriceConverterInput, basePriceConverterInput);
    targetPriceConverterInput.blur();
    basePriceConverterInput.blur();
  };

  const handleConversionTargetChange = (target: string) => {
    if (target === state.target.symbol) return;

    const newtargetPrice =
      conversionOptions[target.toLowerCase() as keyof typeof conversionOptions];

    dispatch({
      name: "changeTarget",
      payload: { newTarget: { price: newtargetPrice, symbol: target } },
    });
  };

  const id = "price_converter_dropdown";

  return (
    <DropDown
      id={id}
      toggleVisibility={toggleVisibility}
      isOpen={isOpen}
      label={state.target.symbol.toUpperCase()}
      style={{ backgroundColor: "transparent" }}
    >
      <>
        <SmallSizeWrapper>
          <Suspense fallback={<ScrimFallback />}>
            <ConverterOptionsBottomSheet
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              filteredCurrencyTypes={filteredCurrencyTypes}
              handleConversionTargetChange={handleConversionTargetChange}
              id="id"
              toggleVisibility={toggleVisibility}
            />
          </Suspense>
        </SmallSizeWrapper>
        <MediumSizeWrapper>
          <Suspense fallback={<ScrimFallback />}>
            <ConverterOptionsDialog
              searchInput={searchInput}
              setSearchInput={setSearchInput}
              filteredCurrencyTypes={filteredCurrencyTypes}
              handleConversionTargetChange={handleConversionTargetChange}
              id="id"
              toggleVisibility={toggleVisibility}
            />
          </Suspense>
        </MediumSizeWrapper>
      </>
    </DropDown>
  );
};

export default PriceConverterDropdown;

export type CurrencyTypes = {
  fiats: (CurrencyInfo & { countryCode: string })[];
  cryptos: (CurrencyInfo & { imgSrc: string })[];
};

export type CurrencyInfo = {
  symbol: string;
};

function getCurrencyTypes(
  conversionOption: RelevantCoinData["market_data"]["current_price"]
): CurrencyTypes {
  const result: CurrencyTypes = { fiats: [], cryptos: [] };

  Object.entries(conversionOption).map(([currency, price]) => {
    if (currencyToCountryMap[currency.toUpperCase()]) {
      result.fiats.push({
        symbol: currency,
        countryCode: currencyToCountryMap[currency.toUpperCase()],
      });
    } else if (cryptoImgSrc[currency]) {
      result.cryptos.push({ symbol: currency, imgSrc: cryptoImgSrc[currency] });
    }
  });

  return result;
}
