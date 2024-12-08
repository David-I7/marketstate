"use client";
import FilterChipDD from "@/components/chips/FilterChipDD";
import ChevronDown from "@/components/icons/ChevronDown";
import React, { Suspense, useState } from "react";
import FilterChipLink from "../FilterChipLink";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import ScrimFallback from "@/app/components/highlights/ScrimFallback";
import { lazy } from "react";

const BlockchainExplorersMenu = lazy(() => import("./BlockchainExplorersMenu"));
const BlockchainExplorersBS = lazy(() => import("./BlockchainExplorersBS"));

const BlockchainExplorers = ({
  blockchainSites,
  coinName,
}: {
  blockchainSites: string[];
  coinName: string;
}) => {
  const explorerNames: string[][] = [];
  const explorers: Set<string> = new Set();
  blockchainSites.map((site) => {
    if (site) {
      const name = site.match(/https:\/\/(.*?)\//);
      if (name && !explorers.has(name[1])) {
        explorerNames.push(name);
        explorers.add(name[1]);
      }
    }
  });

  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleState = () => {
    setIsOpen(!isOpen);
  };

  const id = "blockchain_explorers";

  return (
    <div className="flex gap-1">
      <FilterChipLink
        target="_blank"
        link={explorerNames[0][0]}
        label={explorerNames[0][1]}
      />
      {explorerNames.length > 1 && (
        <div className="relative">
          <FilterChipDD
            style={
              isOpen
                ? {
                    padding: "0.5rem",
                    transform: "rotate(-180deg)",
                    transition: "transform 150ms ease-out",
                  }
                : { padding: "0.5rem", transition: "transform 150ms ease-out" }
            }
            isOpen={isOpen}
            label={<ChevronDown />}
            id={id}
            toggleState={toggleState}
            hasTransform={false}
          >
            <>
              <SmallSizeWrapper>
                <Suspense fallback={<ScrimFallback />}>
                  <BlockchainExplorersBS
                    id={id}
                    toggleVisibility={toggleState}
                    coinName={coinName}
                    blockchainSites={explorerNames}
                  />
                </Suspense>
              </SmallSizeWrapper>
              <MediumSizeWrapper>
                <Suspense fallback={<></>}>
                  <BlockchainExplorersMenu
                    id={id}
                    toggleVisibility={toggleState}
                    blockchainSites={explorerNames}
                  />
                </Suspense>
              </MediumSizeWrapper>
            </>
          </FilterChipDD>
        </div>
      )}
    </div>
  );
};

export default BlockchainExplorers;
