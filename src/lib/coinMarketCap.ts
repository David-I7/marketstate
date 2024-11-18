import API_ENDPOINTS, { DEFAULT_TOTAL_RESULTS } from "@/data/api";
import ErrorBuilder from "@/utils/errorBuilder";
import { NetworkReqReturnType } from "@/interfaces/networkReq";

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
  NetworkReqReturnType<RelevantExhangeIds>
> => {
  let data;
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
    .then((res) => (data = res))
    .catch((err) => (error = err as Error));

  return { data, error };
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
  }[];
};

export const getExchangeData = async (
  exchangeIds: RelevantExhangeIds,
  perPage: number,
  page: number
): Promise<NetworkReqReturnType<RelevantExhangeData>> => {
  let data;
  let error;

  let Ids: number[] = [];
  const start = page * perPage - perPage;
  const end = page * perPage;
  //assuming perPage and page are validated
  for (let i = start; i < end; i++) {
    Ids.push(exchangeIds.data[i].id);
  }
  console.log(Ids, start, end);

  // const queryParams = new URLSearchParams({
  //   id: Ids.join(),
  //   aux: "urls,logo,description,date_launched",
  // }).toString();

  // await fetch(`${API_ENDPOINTS.exchangeData}?${queryParams}`, {
  //   headers: {
  //     "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY!,
  //   },
  // })
  //   .then((res) => {
  //     if (res.status >= 400)
  //       throw ErrorBuilder.createFetchError(res.status, res.statusText);
  //     else {
  //       return res.json();
  //     }
  //   })
  //   .then((res) => (data = res))
  //   .catch((err) => (error = err as Error));

  return { data, error };
};
