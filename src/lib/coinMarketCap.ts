import API_ENDPOINTS, { CACHE_KEYS, DEFAULT_TOTAL_RESULTS } from "@/data/api";
import ErrorBuilder from "@/utils/errorBuilder";
import { NetworkReqReturnType } from "@/interfaces/networkReq";
import getOrSetCache from "@/services/redisDataAccess";
import { validateExchangesRequest } from "@/utils/validation";
import redisClient from "@/services/redisClient";

type Status = {
  timestamp: Date;
  error_code: number;
  error_message: null | string;
  elapsed: number;
  credit_count: number;
  notice: null | string;
};

type RelevantGlobalData = {
  btc_dominance: number;
  btc_dominance_24h_percentage_change: number;
  eth_dominance: number;
  eth_dominance_24h_percentage_change: number;
  active_exchanges: number;
  total_cryptocurrencies: number;
  quote: {
    USD: {
      total_market_cap: number;
      total_volume_24h: number;
      total_market_cap_yesterday_percentage_change: number;
      total_volume_24h_yesterday_percentage_change: number;
    };
  };
};

export type GlobalMetadata = {
  status: Status;
  data: RelevantGlobalData;
};

export const getGolbalMetadata = async (): Promise<
  NetworkReqReturnType<GlobalMetadata>
> => {
  let data;
  let error;
  await fetch(API_ENDPOINTS.globalMetadata, {
    headers: {
      "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw ErrorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (data = res))
    .catch((err) => (error = err as Error));

  return { data, error };
};

type RelevantExhangeIds = {
  data: {
    id: number;
    name: string;
    slug: string;
    is_active: number;
    is_listed: number;
    is_redistributable: number;
  }[];
};

export const getExchangeIDs = async (): Promise<
  NetworkReqReturnType<number[]>
> => {
  let exchangeIds: RelevantExhangeIds | undefined;
  let error;

  const queryParams = new URLSearchParams({
    start: "1",
    limit: `${DEFAULT_TOTAL_RESULTS}`,
    sort: "volume_24h",
    aux: "is_active",
  }).toString();

  await fetch(`${API_ENDPOINTS.exchangeIds}?${queryParams}`, {
    headers: {
      "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw ErrorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (exchangeIds = res))
    .catch((err) => (error = err as Error));

  if (!exchangeIds) return { data: undefined, error };

  const idList: number[] = [];

  exchangeIds.data.map((exchangeId) => idList.push(exchangeId.id));

  return { data: idList, error };
};

export type RelevantExhangeData = {
  data: {
    [index: string]: {
      id: number;
      name: string;
      slug: string;
      description: string;
      logo: string;
      fiats: string[];
      urls: {
        twitter: string[];
        blog: string[];
        website: string[];
        chat: string[];
        actual: string[];
        fee: string[];
      };
      date_launched: string;
      maker_fee: number;
      taker_fee: number;
      spot_volume_usd: number;
      spot_volume_last_updated: string;
      weekly_visits: number;
    };
  };
};

export const getExchangeData = async (
  exchangeIds: number[]
): Promise<NetworkReqReturnType<RelevantExhangeData>> => {
  let exchangeData: RelevantExhangeData | undefined;
  let error;

  const queryParams = new URLSearchParams({
    id: exchangeIds.join(),
    aux: "urls,logo,description,date_launched",
  }).toString();

  await fetch(`${API_ENDPOINTS.exchangeData}?${queryParams}`, {
    headers: {
      "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw ErrorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (exchangeData = res))
    .catch((err) => (error = err as Error));

  if (!exchangeData) return { data: undefined, error };

  return { data: undefined, error };
};

export async function getPaginatedExchangeData(
  page: number,
  perPage: number
): Promise<{
  paginatedExchangeData: PaginatedExchangeData[];
  totalResults: number;
}> {
  const exchangeIdsPromise = getOrSetCache(
    CACHE_KEYS.exchangeIds,
    getExchangeIDs
  );
  const awaitedExchangeIds = await exchangeIdsPromise;
  if (awaitedExchangeIds.error) throw awaitedExchangeIds.error;
  const exchangeIds = awaitedExchangeIds.data!;

  const exchangeDataPromise = getOrSetCache(`${CACHE_KEYS.exchangeData}`, () =>
    getExchangeData(exchangeIds)
  );

  const awaitedExchangeData = await exchangeDataPromise;
  if (awaitedExchangeData.error) throw awaitedExchangeData.error;
  const exchangeData = awaitedExchangeData.data!;

  let paginatedExchangeData: PaginatedExchangeData[] = [];
  const totalResults = Object.keys(exchangeData.data).length;
  const start = page * perPage - perPage;
  const end = page * perPage < totalResults ? page * perPage : totalResults;
  //assuming perPage and page are validated
  for (let i = start; i < end; i++) {
    const exchange = exchangeData.data[exchangeIds[i]];
    const mutatedExchange: PaginatedExchangeData = {
      ...exchange,
      exchange_rank: i + 1,
    };
    paginatedExchangeData.push(mutatedExchange);
  }

  return { paginatedExchangeData, totalResults };
}

export type PaginatedExchangeData = RelevantExhangeData["data"][string] & {
  exchange_rank: number;
};
