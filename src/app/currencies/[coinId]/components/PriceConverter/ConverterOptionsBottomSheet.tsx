import SearchBar from "@/app/components/SearchBar";
import BottomSheet from "@/components/pagination/BottomSheet";
import React, { SetStateAction } from "react";
import ReactCountryFlag from "react-country-flag";
import { CurrencyTypes } from "./PriceConverterDropdown";

const ConverterOptionsBottomSheet = ({
  toggleVisibility,
  id,
  handleConversionTargetChange,
  filteredCurrencyTypes,
  searchInput,
  setSearchInput,
}: {
  toggleVisibility: () => void;
  id: string;
  handleConversionTargetChange: (target: string) => void;
  filteredCurrencyTypes: CurrencyTypes;
  searchInput: string;
  setSearchInput: React.Dispatch<SetStateAction<string>>;
}) => {
  const ariaControlsId = "currency_options";

  return (
    <BottomSheet
      id={id}
      height="75vh"
      onClickClose={toggleVisibility}
      heading="Select Currency"
    >
      <div className="px-6 mt-3" onClick={(e) => e.stopPropagation()}>
        <SearchBar
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          ariaControlsId={ariaControlsId}
        />
      </div>
      <ul
        id={ariaControlsId}
        className="mt-4 px-6 flex flex-col font-body-m text-on-surface-body flex-1 overflow-y-auto mb-3"
      >
        {filteredCurrencyTypes.fiats.length > 0 && (
          <div className="mb-6">
            <div className="mb-3 font-medium">Fiat Currencies</div>
            {filteredCurrencyTypes.fiats.map((currency) => {
              return (
                <li
                  onClick={() => {
                    handleConversionTargetChange(currency.symbol.toUpperCase());
                    toggleVisibility();
                  }}
                  className="flex min-h-10 items-center gap-2 hover:bg-surface-container-normal cursor-pointer transition-colors rounded px-3"
                  key={`currency_option_${currency.countryCode}`}
                >
                  <div className="h-6 w-6 flex-shrink-0 rounded-full grid place-content-center justify-stretch content-stretch">
                    <ReactCountryFlag
                      style={{ minHeight: "100%", minWidth: "100%" }}
                      className="rounded-full object-cover"
                      width={"24px"}
                      height={"24px"}
                      loading="lazy"
                      svg={true}
                      countryCode={currency.countryCode}
                    />
                  </div>

                  {currency.symbol.toUpperCase()}
                </li>
              );
            })}{" "}
          </div>
        )}
        {filteredCurrencyTypes.cryptos.length > 0 && (
          <div>
            <div className="mb-3 font-medium">Cryptocurrencies</div>
            {filteredCurrencyTypes.cryptos.map((currency) => {
              return (
                <li
                  onClick={() => {
                    handleConversionTargetChange(currency.symbol.toUpperCase());
                    toggleVisibility();
                  }}
                  className="flex min-h-10 items-center gap-2 hover:bg-surface-container-normal cursor-pointer transition-colors rounded px-3"
                  key={`currency_option_${currency.symbol}`}
                >
                  <div className="h-6 w-6 flex-shrink-0 rounded-full grid place-content-center">
                    <img
                      src={currency.imgSrc}
                      alt={`${currency.symbol} logo`}
                    />
                  </div>

                  {currency.symbol.toUpperCase()}
                </li>
              );
            })}{" "}
          </div>
        )}
      </ul>
    </BottomSheet>
  );
};

export default ConverterOptionsBottomSheet;
