import API_ENDPOINTS, { CACHE_KEYS } from "@/data/api";
import { NetworkReqReturnType } from "@/interfaces/networkReq";
import redisClient from "@/services/redisClient";
import getOrSetCache, {
  DEFAULT_CACHE_EXPIRATION,
} from "@/services/redisDataAccess";
import errorBuilder from "@/utils/errorBuilder";
import { validateCoinsRequest } from "@/utils/validation";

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
  category: string = ""
): Promise<NetworkReqCoinList> => {
  const PAGE = "1";
  const PER_PAGE = "250";
  let data: RelevantCoinListDataType[] | undefined;
  let error;

  const queryString = new URLSearchParams({
    vs_currency: "usd",
    per_page: PER_PAGE,
    page: PAGE,
    sparkline: "true",
    precision: "full",
    price_change_percentage: "1h,7d",
  }).toString();

  await fetch(
    `${API_ENDPOINTS.coinList}?${queryString}${
      category ? `&category=${category}` : ""
    }`,
    {
      headers: {
        x_cg_demo_api_key: process.env.CG_API_KEY!,
      },
    }
  )
    .then((res) => {
      if (res.status >= 400)
        throw errorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (data = res as RelevantCoinListDataType[]))
    .catch((err) => (error = err as Error));

  if (!data) return { data, error };

  if (category === "") {
    if (!(await redisClient.keys(CACHE_KEYS.coinIds)).length) {
      const { err } = await setCoinIDs(data);
      if (err) {
        return { data: undefined, error: err };
      }
    }
  }

  return { data, error: undefined };
};

export type CoinIds = { [index: string]: string };

export const getPaginatedCoinsList = async (
  unverifiedPage: number = 1,
  perPage: number = 100,
  category: string = "",
  includeCoinIds: boolean = false
): Promise<{
  data: RelevantCoinListDataType[];
  totalResults: number;
  validPage: number;
  coinIds: CoinIds | undefined;
}> => {
  const allCoinsPomise = getOrSetCache(
    `${CACHE_KEYS.coinList}category=${category}`,
    () => getCoinList(category)
  );

  let coinIds: CoinIds | undefined;
  let coinIdsPromise: Promise<NetworkReqReturnType<CoinIds>> | undefined;
  if (includeCoinIds) {
    coinIdsPromise = getOrSetCache(CACHE_KEYS.coinIds, () => getCoinIds());
  }

  const allCoins = await allCoinsPomise;

  if (allCoins.error) throw allCoins.error;

  const coinList = allCoins.data!;

  const totalResults = coinList.length;
  const validPage = validateCoinsRequest(unverifiedPage, perPage, totalResults);

  const paginatedCoins: RelevantCoinListDataType[] = [];
  const start = validPage * perPage - perPage;
  const end =
    validPage * perPage < totalResults ? validPage * perPage : totalResults;

  for (let i = start; i < end; i++) {
    paginatedCoins.push(coinList[i]);
  }

  if (coinIdsPromise) {
    let res = await coinIdsPromise;
    if (res.error) throw res.error;
    coinIds = res.data!;
  }

  return { coinIds, data: paginatedCoins, totalResults, validPage };
};

async function getCoinIds(): Promise<NetworkReqReturnType<CoinIds>> {
  const PAGE = "1";
  const PER_PAGE = "250";
  let coinList: RelevantCoinListDataType[] | undefined;
  let error: Error | undefined;
  let data: CoinIds | undefined;

  const queryString = new URLSearchParams({
    vs_currency: "usd",
    per_page: PER_PAGE,
    page: PAGE,
    sparkline: "true",
    precision: "full",
    price_change_percentage: "1h,7d",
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
    .then((res) => (coinList = res as RelevantCoinListDataType[]))
    .catch((err) => (error = err as Error));

  if (!coinList) return { data, error };

  if (!(await redisClient.KEYS(`${CACHE_KEYS.coinList}category=`)).length) {
    const { err } = await setCoinList(coinList);

    if (err) {
      return { data: undefined, error: err };
    }
  }

  const coinIds: CoinIds = {};
  coinList.map((coin) => {
    coinIds[coin.id] = coin.id;
  });

  return { data: coinIds, error };
}

async function setCoinIDs(top250List: RelevantCoinListDataType[]) {
  const coinIds: CoinIds = {};
  let err: Error | undefined;
  top250List.map((coin) => {
    coinIds[coin.id] = coin.id;
  });
  try {
    await redisClient.setEx(
      CACHE_KEYS.coinIds,
      DEFAULT_CACHE_EXPIRATION,
      JSON.stringify(coinIds)
    );
  } catch (error) {
    err = error as Error;
  }

  return { coinIds, err };
}

async function setCoinList(top250List: RelevantCoinListDataType[]) {
  let err: Error | undefined;
  try {
    await redisClient.setEx(
      `${CACHE_KEYS.coinList}category=`,
      DEFAULT_CACHE_EXPIRATION,
      JSON.stringify(top250List)
    );
  } catch (error) {
    err = error as Error;
  }
  return { top250List, err };
}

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
<<<<<<< HEAD
=======

export type SearchResultsHome = (
  | Pick<RelevantTrendingData, "coins">
  | RelevantCoinListDataType
)[];
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
