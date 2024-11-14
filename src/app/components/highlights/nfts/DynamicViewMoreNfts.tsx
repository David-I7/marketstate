"use client";

import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import React, { Suspense } from "react";
import ViewMoreDialogNFTs from "./ViewMoreNFTsDialog";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import { RelevantTrendingData } from "@/lib/coinGecko";
import ViewMore from "@/components/buttons/ViewMore";
import { lazy } from "react";
import ScrimFallback from "../ScrimFallback";

const ViewMoreNfts = lazy(() => import("../bottomSheets/ViewMoreNfts"));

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
        <ViewMore isOpen={isOpen} id={id} toggleDialog={toggleDialog}>
          <Suspense fallback={<ScrimFallback />}>
            <ViewMoreNfts toggleDialog={toggleDialog} id={id} data={data} />
          </Suspense>
        </ViewMore>
      </SmallSizeWrapper>
    </>
  );
};

export default DynamicViewMoreNfts;
