import SearchBar from "@/app/components/SearchBar";
import Dialog from "@/components/Dialog";
import IconTarget from "@/components/IconTarget";
import currencyToCountryMap from "@/data/currencies";
import { Dispatch, SetStateAction } from "react";
import ReactCountryFlag from "react-country-flag";
import { MdClose } from "react-icons/md";

type FiatsInfoDialogProps = {
  id: string;
  onClickClose: () => void;
  filteredFiats: string[];
  setSearchInput: Dispatch<SetStateAction<string>>;
  searchInput: string;
  ariaControlsId: string;
  heading: string;
};

const FiatsInfoDialog = ({
  onClickClose,
  searchInput,
  setSearchInput,
  ariaControlsId,
  filteredFiats,
  heading,
  id,
}: FiatsInfoDialogProps) => {
  return (
    <Dialog
      style={{
        width: "100%",
        height: "100%",
        maxHeight: "700px",
        maxWidth: "500px",
        padding: "24px",
      }}
      id={id}
      toggleDialog={onClickClose}
      isOpen={true}
    >
      <div className="bg-surface-container-lowest flex flex-col h-full rounded-[32px] overflow-y-hidden">
        <div className="relative flex items-center justify-center text-on-surface-heading-varient font-body-l font-medium h-12 border-b border-b-outline-varient">
          <p className="font-semibold">{heading}</p>
          <div className="absolute right-3">
            <IconTarget
              handleClick={onClickClose}
              hover=""
              color=""
              icon={<MdClose size={24} />}
            />
          </div>
        </div>
        <div className="px-6 mt-3">
          <SearchBar
            searchInput={searchInput}
            setSearchInput={setSearchInput}
            ariaControlsId={ariaControlsId}
          />
        </div>
        <ul
          id={ariaControlsId}
          className="mt-4 px-6 pb-3 flex flex-col font-body-m text-on-surface-body flex-1 overflow-y-auto"
        >
          {filteredFiats.map((fiat, index) => {
            return (
              <li
                className="flex items-center min-h-10 gap-2"
                key={`${fiat}_${index}`}
              >
                <div className="h-6 w-6 bg-surface-container-low rounded-full">
                  {currencyToCountryMap[fiat.replace(/\s*/, "")] ? (
                    <ReactCountryFlag
                      style={{ minHeight: "100%", minWidth: "100%" }}
                      className="rounded-full object-cover"
                      svg={true}
                      loading="lazy"
                      countryCode={currencyToCountryMap[fiat.replace(/\s/, "")]}
                    />
                  ) : null}
                </div>

                {fiat}
              </li>
            );
          })}
        </ul>
      </div>
    </Dialog>
  );
};

export default FiatsInfoDialog;
