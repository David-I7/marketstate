import SearchBar from "@/app/components/SearchBar";
import BottomSheet from "@/components/pagination/BottomSheet";
import React, { Dispatch, SetStateAction } from "react";
import currencyToCountryMap from "@/data/currencies";
import ReactCountryFlag from "react-country-flag";

type FiatsInfoProps = {
  id: string;
  onClickClose: () => void;
  heading: string;
  filteredFiats: string[];
  setSearchInput: Dispatch<SetStateAction<string>>;
  searchInput: string;
  ariaControlsId: string;
};

const FiatsInfo = ({
  filteredFiats,
  id,
  onClickClose,
  heading,
  setSearchInput,
  searchInput,
  ariaControlsId,
}: FiatsInfoProps) => {
  return (
    <BottomSheet
      height="75vh"
      id={id}
      onClickClose={onClickClose}
      heading={heading}
    >
      <div className="px-6 mt-3">
        <SearchBar
          searchInput={searchInput}
          setSearchInput={setSearchInput}
          ariaControlsId={ariaControlsId}
        />
      </div>

      <ul
        id={ariaControlsId}
        className="mt-4 px-6 flex flex-col font-body-m text-on-surface-body flex-1 overflow-y-auto pb-3"
      >
        {filteredFiats.map((fiat, index) => {
          const strippedText = fiat.replace(/\s*/, "");
          if (strippedText.length > 3) return;
          const countryCode = currencyToCountryMap[strippedText];

          if (!countryCode) return;

          return (
            <li
              className="flex items-center min-h-10 gap-2"
              key={`${fiat}_${index}`}
            >
              <div className="h-6 w-6 bg-surface-container-low rounded-full">
                <ReactCountryFlag
                  style={{ minHeight: "100%", minWidth: "100%" }}
                  className="rounded-full object-cover"
                  svg={true}
                  loading="lazy"
                  countryCode={countryCode}
                />
              </div>

              {fiat}
            </li>
          );
        })}
      </ul>
    </BottomSheet>
  );
};

export default FiatsInfo;
