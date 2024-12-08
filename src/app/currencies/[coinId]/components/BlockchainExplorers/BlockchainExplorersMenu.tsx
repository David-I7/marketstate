import Menu from "@/components/Menu";
import React from "react";
import { MdOpenInNew } from "react-icons/md";

const BlockchainExplorersMenu = ({
  toggleVisibility,
  id,
  blockchainSites,
}: {
  toggleVisibility: () => void;
  id: string;
  blockchainSites: string[][];
}) => {
  return (
    <Menu
      style={{
        minWidth: "100%",
        left: "auto",
        right: "0",
        transform: "translateY(-100%)",
        bottom: "auto",
        top: "-0.5rem",
        borderRadius: "0.5rem",
        overflow: "hidden",
      }}
      id={id}
      onClickClose={toggleVisibility}
    >
      <ul className="bg-surface-container-normal p-2">
        {blockchainSites.map(([siteLink, siteName]) => {
          return (
            <li key={`explorer_${siteName}`} className="w-full">
              <a
                onClick={toggleVisibility}
                target="_blank"
                href={siteLink}
                className="min-h-10 px-2 font-medium w-full bg-surface-container-normal hover:brightness-85 rounded flex  gap-2 items-center justify-between"
              >
                {siteName}
                <MdOpenInNew className="flex-shrink-0" size={18} />
              </a>
            </li>
          );
        })}
      </ul>
    </Menu>
  );
};

export default BlockchainExplorersMenu;
