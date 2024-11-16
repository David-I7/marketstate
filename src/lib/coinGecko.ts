import API_ENDPOINTS from "@/data/api";
import { NetworkReqReturnType } from "@/interfaces/networkReq";
import errorBuilder from "@/utils/errorBuilder";

export type RelevantCoinListDataType = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number;
  total_volume: number;
  price_change_percentage_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  max_supply: number;
  total_supply: number;
  sparkline_in_7d: {
    price: number[];
  };
  price_change_percentage_1h_in_currency: number;
  price_change_percentage_7d_in_currency: number;
};

export type NetworkReqCoinList = NetworkReqReturnType<
  RelevantCoinListDataType[]
>;

export const getCoinList = async (
  page: string = "1",
  per_page: string = "100",
  category: string = ""
): Promise<NetworkReqCoinList> => {
  let data;
  let error;

  const queryString = new URLSearchParams({
    vs_currency: "usd",
    per_page,
    page,
    sparkline: "true",
    precision: "full",
    price_change_percentage: "1h,7d",
    category,
  }).toString();

  await fetch(`${API_ENDPOINTS.coinList}?${queryString}`, {
    headers: {
      x_cg_demo_api_key: process.env.CG_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw errorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (data = res))
    .catch((err) => (error = err as Error));

  return { data, error };
};

export type RelevantTrendingData = {
  coins: {
    item: {
      id: string;
      coin_id: number;
      name: string;
      symbol: string;
      market_cap_rank: number;
      small: string;
      data: {
        price: number;
        price_change_percentage_24h: {
          usd: number;
        };
      };
    };
  }[];
  nfts: {
    id: string;
    name: string;
    symbol: string;
    thumb: string;
    nft_contract_id: number;
    native_currency_symbol: string;
    floor_price_in_native_currency: number;
    floor_price_24h_percentage_change: number;
  }[];
};

export type NetworkReqTrendingData = NetworkReqReturnType<RelevantTrendingData>;

export async function getTrendingData(): Promise<NetworkReqTrendingData> {
  let data;
  let error;

  await fetch(API_ENDPOINTS.trending, {
    headers: {
      x_cg_demo_api_key: process.env.CG_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw errorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (data = res))
    .catch((err) => (error = err as Error));

  return { data, error };
}

export type SearchResultsHome = (
  | Pick<RelevantTrendingData, "coins">
  | RelevantCoinListDataType
)[];
