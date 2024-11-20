import CryptoTable1H from "@/app/components/cryptoTable/tds/CryptoTable1H";
import CryptoTable24H from "@/app/components/cryptoTable/tds/CryptoTable24H";
import CryptoTable7D from "@/app/components/cryptoTable/tds/CryptoTable7D";
import CryptoTableCirculatingSupply from "@/app/components/cryptoTable/tds/CryptoTableCirculatingSupply";
import CryptoTableMarketCap from "@/app/components/cryptoTable/tds/CryptoTableMarketCap";
import CryptoTableSparkline from "@/app/components/cryptoTable/tds/CryptoTableSparkline";
import CryptoTableVolume from "@/app/components/cryptoTable/tds/CryptoTableVolume";
import CryptoTable1hTH from "@/app/components/cryptoTable/ths/CryptoTable1hTH";
import CryptoTable24hTH from "@/app/components/cryptoTable/ths/CryptoTable24hTH";
import CryptoTable7dTH from "@/app/components/cryptoTable/ths/CryptoTable7dTH";
import CryptoTableCirculatingSupplyTH from "@/app/components/cryptoTable/ths/CryptoTableCirculatingSupplyTH";
import CryptoTableLast7DaysTH from "@/app/components/cryptoTable/ths/CryptoTableLast7DaysTH";
import CryptoTableMarketCapTH from "@/app/components/cryptoTable/ths/CryptoTableMarketCapTH";
import CryptoTableVolumeTH from "@/app/components/cryptoTable/ths/CryptoTableVolumeTH";
import { RelevantCoinListDataType } from "@/lib/coinGecko";
import { ReactElement } from "react";

export const CRYPTO_TABLE_HEADINGS = {
  FAVORITES: "",
  RANK: "#",
  NAME: "Name",
  PRICE: "Price",
  "1H%": "1h%",
  "24H%": "24h%",
  "7D%": "7d%",
  MARKETCAP: "Market Cap",
  "VOLUME(24H)": "Volume (24h)",
  CIRCULATING_SUPPLY: "Circulating Supply",
  LAST_7_DAYS: "Last 7 days",
};

export type DynamicTDProps = {
  coin: RelevantCoinListDataType;
  inRangeLarge: boolean;
};

export type DynamicTHProps = {
  handleClick: (field: keyof RelevantCoinListDataType) => void;
  sortOrder: {
    field: keyof RelevantCoinListDataType;
    order: "asc" | "desc";
  };
};

export const TableTHLookup = new Map<
  string,
  (data: DynamicTHProps) => ReactElement
>();

TableTHLookup.set("1h%", (data: DynamicTHProps) => (
  <CryptoTable1hTH handleClick={data.handleClick} sortOrder={data.sortOrder} />
));
TableTHLookup.set("24h%", (data: DynamicTHProps) => (
  <CryptoTable24hTH handleClick={data.handleClick} sortOrder={data.sortOrder} />
));
TableTHLookup.set("7d%", (data: DynamicTHProps) => (
  <CryptoTable7dTH handleClick={data.handleClick} sortOrder={data.sortOrder} />
));
TableTHLookup.set("Market Cap", (data: DynamicTHProps) => (
  <CryptoTableMarketCapTH
    handleClick={data.handleClick}
    sortOrder={data.sortOrder}
  />
));
TableTHLookup.set("Volume (24h)", (data: DynamicTHProps) => (
  <CryptoTableVolumeTH
    handleClick={data.handleClick}
    sortOrder={data.sortOrder}
  />
));
TableTHLookup.set("Circulating Supply", (data: DynamicTHProps) => (
  <CryptoTableCirculatingSupplyTH
    handleClick={data.handleClick}
    sortOrder={data.sortOrder}
  />
));
TableTHLookup.set("Last 7 days", (data: DynamicTHProps) => (
  <CryptoTableLast7DaysTH
    handleClick={data.handleClick}
    sortOrder={data.sortOrder}
  />
));

export const TableTDLookup = new Map<
  string,
  (data: DynamicTDProps) => ReactElement
>();

TableTDLookup.set("1h%", (data: DynamicTDProps) => (
  <CryptoTable1H coin={data.coin} inRangeLarge={data.inRangeLarge} />
));
TableTDLookup.set("24h%", (data: DynamicTDProps) => (
  <CryptoTable24H coin={data.coin} inRangeLarge={data.inRangeLarge} />
));
TableTDLookup.set("7d%", (data: DynamicTDProps) => (
  <CryptoTable7D coin={data.coin} inRangeLarge={data.inRangeLarge} />
));
TableTDLookup.set("Market Cap", (data: DynamicTDProps) => (
  <CryptoTableMarketCap coin={data.coin} inRangeLarge={data.inRangeLarge} />
));
TableTDLookup.set("Volume (24h)", (data: DynamicTDProps) => (
  <CryptoTableVolume coin={data.coin} inRangeLarge={data.inRangeLarge} />
));
TableTDLookup.set("Circulating Supply", (data: DynamicTDProps) => (
  <CryptoTableCirculatingSupply
    coin={data.coin}
    inRangeLarge={data.inRangeLarge}
  />
));
TableTDLookup.set("Last 7 days", (data: DynamicTDProps) => (
  <CryptoTableSparkline coin={data.coin} inRangeLarge={data.inRangeLarge} />
));
