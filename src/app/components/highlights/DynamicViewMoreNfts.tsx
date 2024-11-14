"use client";

import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import React, { useState } from "react";
import ViewMoreDialogNFTs from "./ViewMoreNFTsDialog";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import ViewMoreNfts from "../bottomSheets/ViewMoreNfts";
import { RelevantTrendingData } from "@/lib/coinGecko";

type DynamicViewMoreNftsProps = {
  data: RelevantTrendingData;
  isOpen: boolean;
  toggleDialog: () => void;
};

const DynamicViewMoreNfts = ({
  data,
  toggleDialog,
  isOpen,
}: DynamicViewMoreNftsProps) => {
  const id = "view_more_nfts_dialog";

  return (
    <>
      <MediumSizeWrapper>
        <ViewMoreDialogNFTs
          id={id}
          toggleDialog={toggleDialog}
          isOpen={isOpen}
          data={data}
        />
      </MediumSizeWrapper>
      <SmallSizeWrapper>
        <ViewMoreNfts
          isOpen={isOpen}
          toggleDialog={toggleDialog}
          id={id}
          data={data}
        />
      </SmallSizeWrapper>
    </>
  );
};

export default DynamicViewMoreNfts;
