import ExchangeTableSpotVolume24h from "@/app/(tlNavigation)/exchanges/components/table/td/ExchangeTableSpotVolume24h";
import ExchangeTableWebsite from "@/app/(tlNavigation)/exchanges/components/table/td/ExchangeTableWebsite";
import ExchangeTableWeeklyVisits from "@/app/(tlNavigation)/exchanges/components/table/td/ExchangeTableWeeklyVisits";
import ExchangeTableSupportedFiats from "@/app/(tlNavigation)/exchanges/components/table/td/ExchangeTableSupportedFiats";
import {
  PaginatedExchangeData,
  RelevantExhangeData,
} from "@/lib/coinMarketCap";
import { ReactElement } from "react";
import ExchangeTHSpotVolume24h from "@/app/(tlNavigation)/exchanges/components/table/th/ExchangeTHSpotVolume24h";
import ExchangeTHWeeklyVisits from "@/app/(tlNavigation)/exchanges/components/table/th/ExchangeTHWeeklyVisits";
import ExchangeTHSupportedFiats from "@/app/(tlNavigation)/exchanges/components/table/th/ExchangeTHSupportedFiats";
import ExchangeTHWebsite from "@/app/(tlNavigation)/exchanges/components/table/th/ExchangeTHWebsite";

export const EXCHANGE_TABLE_HEADINGS = {
  RANK: "#",
  NAME: "Name",
  MAKER_FEES: "Maker Fees",
  TAKER_FEES: "Taker Fees",
  SPOT_VOLUME_24H: "Spot Volume (24h)",
  WEEKLY_VISITS: "Weekly Visits",
  FIATS_SUPPORTED: "Fiats Supported",
  WEBSITE: "Website",
};

export type DynamicTDProps = {
  exchange: PaginatedExchangeData;
};

export type DynamicTHProps = {
  handleSort: (field: keyof PaginatedExchangeData) => void;
  sortOrder: {
    field: keyof PaginatedExchangeData;
    order: "asc" | "desc";
  };
};

export const TableTDLookup = new Map<
  string,
  (data: DynamicTDProps) => ReactElement
>();

TableTDLookup.set("Spot Volume (24h)", (data: DynamicTDProps) => (
  <ExchangeTableSpotVolume24h exchange={data.exchange} />
));
TableTDLookup.set("Weekly Visits", (data: DynamicTDProps) => (
  <ExchangeTableWeeklyVisits exchange={data.exchange} />
));
TableTDLookup.set("Fiats Supported", (data: DynamicTDProps) => (
  <ExchangeTableSupportedFiats exchange={data.exchange} />
));
TableTDLookup.set("Website", (data: DynamicTDProps) => (
  <ExchangeTableWebsite exchange={data.exchange} />
));

export const TableTHLookup = new Map<
  string,
  (data: DynamicTHProps) => ReactElement
>();

TableTHLookup.set("Spot Volume (24h)", (data: DynamicTHProps) => (
  <ExchangeTHSpotVolume24h
    handleSort={data.handleSort}
    sortOrder={data.sortOrder}
  />
));
TableTHLookup.set("Weekly Visits", (data: DynamicTHProps) => (
  <ExchangeTHWeeklyVisits
    handleSort={data.handleSort}
    sortOrder={data.sortOrder}
  />
));
TableTHLookup.set("Fiats Supported", (data: DynamicTHProps) => (
  <ExchangeTHSupportedFiats
    handleSort={data.handleSort}
    sortOrder={data.sortOrder}
  />
));
TableTHLookup.set("Website", (data: DynamicTHProps) => (
  <ExchangeTHWebsite handleSort={data.handleSort} sortOrder={data.sortOrder} />
));
