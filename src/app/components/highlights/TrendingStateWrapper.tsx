"use client";
import React, { useState } from "react";
import HighlightsSizeWrapper from "./HighlightsSizeWrapper";
import HighlightsContainer from "./HighlightsContainer";
import TrendingCarousel from "./TrendingCarousel";
import { RelevantTrendingData } from "@/lib/coinGecko";
import TrendingCoins from "./coins/TrendingCoins";
import TrendingNfts from "./nfts/TrendingNfts";

type TrendingStateWrapperProps = {
  data: RelevantTrendingData;
};

const TrendingStateWrapper = ({ data }: TrendingStateWrapperProps) => {
  const [nftIsOpen, setNftIsOpen] = useState<boolean>(false);
  const [coinIsOpen, setCoinIsOpen] = useState<boolean>(false);

  const toggleCoin = React.useCallback(() => {
    setCoinIsOpen(!coinIsOpen);
  }, [coinIsOpen]);
  const toggleNft = React.useCallback(() => {
    setNftIsOpen(!nftIsOpen);
  }, [nftIsOpen]);

  return (
    <>
      <HighlightsSizeWrapper startSize={0} endSize={1024}>
        <HighlightsContainer className="lg:hidden">
          <TrendingCarousel
            nftIsOpen={nftIsOpen}
            coinIsOpen={coinIsOpen}
            toggleCOINDialog={toggleCoin}
            toggleNFTDialog={toggleNft}
            data={data}
          />
        </HighlightsContainer>
      </HighlightsSizeWrapper>
      <HighlightsSizeWrapper
        startSize={1024}
        endSize={Number.POSITIVE_INFINITY}
      >
        <HighlightsContainer className="hidden lg:block">
          <TrendingCoins
            isOpen={coinIsOpen}
            toggleDialog={toggleCoin}
            data={data}
          />
        </HighlightsContainer>
      </HighlightsSizeWrapper>
      <HighlightsSizeWrapper
        startSize={1024}
        endSize={Number.POSITIVE_INFINITY}
      >
        <HighlightsContainer className="hidden lg:block">
          <TrendingNfts
            isOpen={nftIsOpen}
            toggleDialog={toggleNft}
            data={data}
          />
        </HighlightsContainer>
      </HighlightsSizeWrapper>
    </>
  );
};

export default TrendingStateWrapper;
