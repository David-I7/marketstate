"use client";
import { DynamicTDProps } from "@/data/table/exchangeTable";
import InfoModal from "@/components/InfoModal";
import { useState } from "react";
import FiatsInfo from "../FiatsInfo";

const ExchangeTableSupportedFiats = ({ exchange }: DynamicTDProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleVisibility = () => {
    setIsOpen(!isOpen);
  };
  const id = `fiats_supported_by_${exchange.name}`;

  return (
    <td>
      <div className="flex items-center justify-start">
        {exchange.fiats?.length > 3 && (
          <div className="flex flex-col">
            <div className="w-max">
              {exchange.fiats[0]}, {exchange.fiats[1]}, {exchange.fiats[2]}
            </div>
            <div className="font-body-xs text-on-surface-body-varient-lowest mt-1 flex items-center gap-1">
              + {exchange.fiats.length - 3} more{" "}
              <InfoModal
                size={16}
                id={id}
                isOpen={isOpen}
                toggleVisibility={toggleVisibility}
              >
                <FiatsInfo
                  supportedFiats={exchange.fiats}
                  id={id}
                  onClickClose={toggleVisibility}
                  heading={`${exchange.name} Supported Fiats`}
                />
              </InfoModal>
            </div>
          </div>
        )}
        {exchange.fiats?.length < 3 && exchange.fiats?.length > 0 && (
          <>
            <div>{exchange.fiats.join()}</div>
          </>
        )}
        {!exchange.fiats?.length && <div className="text-start w-full">--</div>}
      </div>
    </td>
  );
};

export default ExchangeTableSupportedFiats;
