import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import React from "react";
import ViewMoreDialogCoins from "./ViewMoreCoinsDialog";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import ViewMoreCoins from "../bottomSheets/ViewMoreCoins";
import { RelevantTrendingData } from "@/lib/coinGecko";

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
        <ViewMoreCoins
          id={id}
          isOpen={isOpen}
          toggleDialog={toggleDialog}
          data={data}
        />
      </SmallSizeWrapper>
    </>
  );
};

export default DynamicViewMoreCoins;
