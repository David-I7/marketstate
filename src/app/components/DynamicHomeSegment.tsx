import HomeProvider from "@/context/HomeContext";
import WindowProvider from "@/context/WindowContext";
import React from "react";
import CryptoCurrencies from "./cryptoTable/CryptoCurrencies";
import { getCoinsListFacade } from "@/lib/coinGecko";

type DynamicHomeSegmentProps = {
  deviceType: "mobile" | "tablet" | "pc";
  category: string;
};

const DynamicHomeSegment = async ({
  deviceType,
  category,
}: DynamicHomeSegmentProps) => {
  console.log(deviceType, category);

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
