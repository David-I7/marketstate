import BottomSheet from "@/components/pagination/BottomSheet";
import React from "react";
import { MdOpenInNew } from "react-icons/md";

const BlockchainExplorersBS = ({
  toggleVisibility,
  id,
  coinName,
  blockchainSites,
}: {
  toggleVisibility: () => void;
  id: string;
  coinName: string;
  blockchainSites: string[][];
}) => {
  return (
    <BottomSheet
      id={id}
      heading={`${coinName} Explorers`}
      onClickClose={toggleVisibility}
    >
      <section className="h-full flex flex-col gap-6 mt-3">
        <ul className="px-6">
          {blockchainSites.map(([siteLink, siteName]) => {
            return (
              <li key={`explorer_${siteName}`}>
                <a
                  target="_blank"
                  href={siteLink}
                  className="min-h-10 px-2 rounded font-medium break-all bg-surface-container-lowest hover:bg-surface-container-normal flex gap-2 items-center justify-between"
                >
                  {siteName}
                  <MdOpenInNew className="flex-shrink-0" size={18} />
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </BottomSheet>
  );
};

export default BlockchainExplorersBS;
