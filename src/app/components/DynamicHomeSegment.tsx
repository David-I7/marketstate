import HomeProvider from "@/context/HomeContext";
import WindowProvider from "@/context/WindowContext";
import React from "react";
import CryptoCurrencies from "./cryptoTable/CryptoCurrencies";
import { getCoinsListFacade } from "@/lib/coinGecko";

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

  const { coinIds, coinList } = await getCoinsListFacade(category, true);

  return (
    <WindowProvider deviceType={deviceType}>
      <HomeProvider coinIds={coinIds!} coinList={coinList} category={category}>
        <CryptoCurrencies />
      </HomeProvider>
    </WindowProvider>
  );
};

export default DynamicHomeSegment;
