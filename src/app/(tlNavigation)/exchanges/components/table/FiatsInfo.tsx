import SearchBar from "@/app/components/SearchBar";
import BottomSheet from "@/components/pagination/BottomSheet";
import React, { useDeferredValue, useEffect, useState } from "react";

type FiatsInfoProps = {
  id: string;
  onClickClose: () => void;
  heading: string;
  supportedFiats: string[];
};

const FiatsInfo = ({
  supportedFiats,
  id,
  onClickClose,
  heading,
}: FiatsInfoProps) => {
  const ariaControlsId = "search_controls_fiat_list";
  const [filteredFiats, setFilteredFiats] = useState<string[]>(supportedFiats);
  const [searchInput, setSearchInput] = useState<string>("");
  const deferredInput = useDeferredValue(searchInput);
  const handleFilter = () => {
    setFilteredFiats(
      supportedFiats.filter((fiat) =>
        fiat.toUpperCase().includes(deferredInput.toUpperCase())
      )
    );
  };

  useEffect(() => {
    handleFilter();
  }, [deferredInput]);

  return (
    <BottomSheet
      height="75vh"
      id={id}
      onClickClose={onClickClose}
      heading={heading}
    >
      <div className="overflow-y-auto flex-1 pb-3">
        <div className="px-6 mt-3">
          <SearchBar
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            ariaControlsId={ariaControlsId}
          />
        </div>

        <ul className="mt-4 px-6 flex flex-col font-body-m text-on-surface-body flex-1">
          {filteredFiats.map((fiat) => (
            <li className="flex items-center min-h-10" key={`${fiat}`}>
              {fiat}
            </li>
          ))}
        </ul>
      </div>
    </BottomSheet>
  );
};

export default FiatsInfo;
