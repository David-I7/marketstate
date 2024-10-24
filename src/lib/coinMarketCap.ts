import API_ENDPOINTS from "@/data/api";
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
      "X-CMC_PRO_API_KEY": "b62f668d-8f74-486b-be57-18cb57d8f7d6",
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
