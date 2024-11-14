import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import React, { Suspense } from "react";
import ViewMoreDialogCoins from "./ViewMoreCoinsDialog";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import { RelevantTrendingData } from "@/lib/coinGecko";
import ViewMore from "@/components/buttons/ViewMore";
import { lazy } from "react";
import ScrimFallback from "../ScrimFallback";

const ViewMoreCoins = lazy(() => import("../bottomSheets/ViewMoreCoinsBS"));

type DynamicViewMoreCoinsProps = {
  data: RelevantTrendingData;
  isOpen: boolean;
  toggleDialog: () => void;
};

const DynamicViewMoreCoins = ({
  data,
  isOpen,
  toggleDialog,
}: DynamicViewMoreCoinsProps) => {
  const id = "view_more_coins_dialog";

  return (
    <>
      <MediumSizeWrapper>
        <ViewMoreDialogCoins
          id={id}
          isOpen={isOpen}
          toggleDialog={toggleDialog}
          data={data}
        />
      </MediumSizeWrapper>
      <SmallSizeWrapper>
        <ViewMore id={id} toggleDialog={toggleDialog} isOpen={isOpen}>
          <Suspense fallback={<ScrimFallback />}>
            <ViewMoreCoins id={id} toggleDialog={toggleDialog} data={data} />
          </Suspense>
        </ViewMore>
      </SmallSizeWrapper>
    </>
  );
};

export default DynamicViewMoreCoins;
