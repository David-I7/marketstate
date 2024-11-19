import HomeProvider from "@/context/HomeContext";
import WindowProvider from "@/context/WindowContext";
import React from "react";
import CryptoCurrencies from "./cryptoTable/CryptoCurrencies";
import { getPaginatedCoinsList } from "@/lib/coinGecko";

type DynamicHomeSegmentProps = {
  unverifiedPage: number;
  perPage: number;
  deviceType: "mobile" | "tablet" | "pc";
  category: string;
};

const DynamicHomeSegment = async ({
  unverifiedPage,
  perPage,
  deviceType,
  category,
}: DynamicHomeSegmentProps) => {
  console.log(deviceType, perPage, unverifiedPage, category);

  const { data, totalResults, validPage, coinIds } =
    await getPaginatedCoinsList(unverifiedPage, perPage, category, true);

  return (
    <WindowProvider deviceType={deviceType}>
      <HomeProvider
        coinIds={coinIds!}
        paginatedCoins={data}
        totalResults={totalResults}
        perPage={perPage}
        page={validPage}
        category={category}
      >
        <CryptoCurrencies />
      </HomeProvider>
    </WindowProvider>
  );
};

export default DynamicHomeSegment;
