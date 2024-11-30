// IMPORTANT, HANDLE 429 RESPONSE. TELL USER TO WAIT OR RATE LIMIT THE USER YOURSELF

import API_ENDPOINTS, { CACHE_KEYS } from "@/data/api";
import { NetworkReqReturnType } from "@/interfaces/networkReq";
import redisClient from "@/services/redisClient";
import getOrSetCache, {
  DEFAULT_CACHE_EXPIRATION,
} from "@/services/redisDataAccess";
import { wait } from "@/utils/devUtlis";
import errorBuilder from "@/utils/errorBuilder";
import { validateCoinsRequest } from "@/utils/validation";
import { getGolbalMetadata } from "./coinMarketCap";
import HeatmapData from "@/app/(tlNavigation)/heatmap/components/heatmap/HeatmapData";
import { error } from "console";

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

export type RelevantCoinData = {
  id: string;
  symbol: string;
  name: string;
  categories: string[];
  description: {
    en: string;
  };
  links: {
    homepage: string[];
    whitepaper: string;
    blockchain_site: string[];
    subreddit_url: string;
    repos_url: {
      github: string[];
    };
  };
  image: {
    small: string;
  };
  last_updated: string;
  market_cap_rank: number;
  market_data: {
    current_price: {
      aed: number;
      ars: number;
      aud: number;
      bch: number;
      bdt: number;
      bhd: number;
      bmd: number;
      bnb: number;
      brl: number;
      btc: number;
      cad: number;
      chf: number;
      clp: number;
      cny: number;
      czk: number;
      dkk: 662118;
      dot: number;
      eos: number;
      eth: number;
      eur: number;
      gbp: number;
      gel: number;
      hkd: number;
      huf: number;
      idr: number;
      ils: number;
      inr: number;
      jpy: number;
      krw: number;
      kwd: number;
      lkr: number;
      ltc: number;
      mmk: number;
      mxn: number;
      myr: number;
      ngn: number;
      nok: number;
      nzd: number;
      php: number;
      pkr: number;
      pln: number;
      rub: number;
      sar: number;
      sek: number;
      sgd: number;
      thb: number;
      try: number;
      twd: number;
      uah: number;
      usd: number;
      vef: number;
      vnd: number;
      xag: number;
      xau: number;
      xdr: number;
      xlm: number;
      xrp: number;
      yfi: number;
      zar: number;
      bits: number;
      link: number;
      sats: number;
    };
    ath: {
      usd: number;
    };
    ath_change_percentage: {
      usd: number;
    };
    ath_date: {
      usd: string;
    };
    atl: {
      usd: number;
    };
    atl_change_percentage: {
      usd: number;
    };
    atl_date: {
      usd: string;
    };
    market_cap: {
      usd: number;
    };
    fully_diluted_valuation: {
      usd: number;
    };
    total_volume: {
      usd: number;
    };
    price_change_percentage_24h: number;
    max_supply: 21000000.0;
    max_supply_infinite: false;
    circulating_supply: 19788031.0;
    sparkline_7d: {
      price: number[];
    };
  };

  tickers: {
    base: string;
    target: string;

    market: {
      name: string;
      identifier: string;
    };
    last: number;
    converted_volume: {
      btc: number;
      usd: number;
    };
    trust_score: string;
    bid_ask_spread_percentage: number;
    trade_url: string;
  };
};

export async function getCoinData(
  coinId: string
): Promise<NetworkReqReturnType<RelevantCoinData>> {
  let error;

  const queryString = new URLSearchParams({
    localization: "false",
    community_data: "false",
    developer_data: "false",
    sparkline: "true",
  }).toString();

  const coinData = await fetch(
    `${API_ENDPOINTS.coin}/${coinId}?${queryString}`,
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
    .catch((err) => (error = err as Error));

  return { data: coinData, error };
}

export async function getCoinDataFacade(
  coinId: string
): Promise<NetworkReqReturnType<RelevantCoinData>> {
  const { data: coinIds, error: coinIdsError } = await getOrSetCache(
    CACHE_KEYS.coinIds,
    getCoinIds
  );

  if (coinIdsError) return { data: undefined, error: coinIdsError };

  if (!coinIds![coinId])
    return { data: undefined, error: new Error("Not Found") };

  const { data: coinData, error: coinDataError } = await getOrSetCache(
    coinId,
    () => getCoinData(coinId)
  );

  return { data: coinData, error: coinDataError };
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
        sparkline: string;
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
    data: {
      h24_volume: string;
      h24_average_sale_price: string;
      sparkline: string;
    };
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

type RelevantNftIds = {
  id: string;
}[];

export const getNFTIDs = async (): Promise<NetworkReqReturnType<string[]>> => {
  const PAGE = "1";
  const PER_PAGE = "7";
  let NFTIds: RelevantNftIds | undefined;
  let error;

  const queryParams = new URLSearchParams({
    page: PAGE,
    per_page: PER_PAGE,
    order: "market_cap_usd_desc",
  }).toString();

  await fetch(`${API_ENDPOINTS.nftIds}?${queryParams}`, {
    headers: {
      "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw errorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (NFTIds = res))
    .catch((err) => (error = err as Error));

  if (!NFTIds) return { data: undefined, error };

  const idList: string[] = [];

  NFTIds.map((nft) => idList.push(nft.id));

  return { data: idList, error };
};

export type RelevantNFTData = {
  id: string;
  asset_platform_id: string;
  name: string;
  symbol: string;
  image: {
    small: string;
  };
  banner_image: string;
  native_currency_symbol: string;
  floor_price_in_usd_24h_percentage_change: number;
  floor_price: {
    native_currency: number;
  };
  market_cap: {
    usd: number;
  };
  market_cap_24h_percentage_change: {
    usd: number;
  };
  one_day_sales: number;
  total_supply: number;
  one_day_sales_24h_percentage_change: number;
  number_of_unique_addresses: number;
  links: {
    homepage: string;
  };
};

export const getNFTData = async (
  nftIds: string[]
): Promise<NetworkReqReturnType<RelevantNFTData[]>> => {
  let nftData: RelevantNFTData[] | undefined;
  let error;

  let nftPromises: Promise<RelevantNFTData>[] = [];

  nftIds.map(async (id) => {
    nftPromises.push(getNFT(id));
    // need to wait or else will get a 429 response (Probably prevents against DDOS)
    await wait(100);
  });

  //these are ordered already by market_cap_desc
  try {
    nftData = await Promise.all(nftPromises);
  } catch (err) {
    error = err as Error;
  }

  return { data: nftData, error };
};
export const getNFT = async (nftId: string): Promise<RelevantNFTData> => {
  let nftData!: RelevantNFTData;
  let error;

  await fetch(`${API_ENDPOINTS.nftData}/${nftId}`, {
    headers: {
      "X-CMC_PRO_API_KEY": process.env.CMC_API_KEY!,
    },
  })
    .then((res) => {
      if (res.status >= 400)
        throw errorBuilder.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (nftData = res))
    .catch((err) => (error = err as Error));

  if (!nftData) throw error; // rejects the promise

  return nftData;
};

export async function getNFTDataFacade(): Promise<
  NetworkReqReturnType<RelevantNFTData[]>
> {
  const { data: nftIds, error: nftIdError } = await getOrSetCache(
    CACHE_KEYS.nftIds,
    getNFTIDs
  );

  if (nftIdError) return { data: undefined, error: nftIdError };

  const { data: nftData, error: nftDataError } = await getOrSetCache(
    CACHE_KEYS.nftData,
    () => getNFTData(nftIds!)
  );

  if (nftDataError) return { data: undefined, error: nftDataError };

  return { data: nftData, error: undefined };
}

export type RelevantHeatmapData = {
  symbol: string;
  dominance: number;
  currentPrice?: number;
  change_percentage_24h?: number;
  id?: string;
  market_cap?: number;
  total_volume?: number;
  image?: string;
  name?: string;
};

export async function getHeatmapData(): Promise<
  NetworkReqReturnType<RelevantHeatmapData[]>
> {
  const TOTAL_COINS_IN_HEATMAP = 10;

  const globalMetadataPromise = getOrSetCache(
    CACHE_KEYS.globalMetadata,
    getGolbalMetadata
  );
  const coinListPromise = getOrSetCache(CACHE_KEYS.coinList, getCoinList);

  const { data: globalMetadata, error: globalMetadataError } =
    await globalMetadataPromise;
  if (globalMetadataError)
    return { data: undefined, error: globalMetadataError };
  const { data: coinList, error: coinListError } = await coinListPromise;
  if (globalMetadataError) return { data: undefined, error: coinListError };

  const heatMapData: RelevantHeatmapData[] = [];
  const totalMarketCap = globalMetadata!.data.quote.USD.total_market_cap;
  //Prevent unsynchronized data from globalMetadata and coinList fetch
  const btcDominance = globalMetadata!.data.btc_dominance;
  const ethDominance = globalMetadata!.data.eth_dominance;
  let topTenDominance: number = 0;
  for (let i = 0; i < TOTAL_COINS_IN_HEATMAP; i++) {
    const dominance =
      coinList![i].symbol === "btc"
        ? btcDominance
        : coinList![i].symbol === "eth"
        ? ethDominance
        : (coinList![i].market_cap * 100) / totalMarketCap;

    topTenDominance += dominance;

    heatMapData.push({
      id: coinList![i].id,
      market_cap: coinList![i].market_cap,
      total_volume: coinList![i].total_volume,
      symbol: coinList![i].symbol,
      dominance,
      currentPrice: coinList![i].current_price,
      change_percentage_24h: coinList![i].price_change_percentage_24h,
      image: coinList![i].image,
      name: coinList![i].name,
    });
  }

  const othersDominance = 100 - topTenDominance;

  for (let i = 0; i < heatMapData.length; i++) {
    if (heatMapData[i].dominance < othersDominance) {
      heatMapData.splice(i, 0, {
        symbol: "others",
        dominance: othersDominance,
      });
      break;
    }
  }

  return { data: heatMapData, error: undefined };
}
