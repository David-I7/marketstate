import API_ENDPOINTS, { DEFAULT_REVALIDATION } from "@/data/api";
import { NetworkReqReturnType } from "@/interfaces/networkReq";
import errorFactory from "@/utils/errorFactory";
import { getGolbalMetadata } from "./coinMarketCap";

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
      cache: "force-cache",
      next: { revalidate: DEFAULT_REVALIDATION },
    }
  )
    .then((res) => {
      if (res.status >= 400)
        throw errorFactory.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (data = res as RelevantCoinListDataType[]))
    .catch((err) => (error = err as Error));

  if (!data) return { data, error };

  if (category !== "") {
    const filteredData = data.filter((coin) => coin.current_price != null);
    return { data: filteredData, error: undefined };
  }

  return { data: data, error: undefined };
};

export type CoinIds = { [index: string]: string };

export const getCoinsListFacade = async (
  category: string = "",
  includeCoinIds: boolean = false
): Promise<{
  coinList: RelevantCoinListDataType[];
  coinIds: CoinIds | undefined;
}> => {
  const allCoinsPomise = getCoinList(category);

  const allCoins = await allCoinsPomise;
  if (allCoins.error) throw allCoins.error;

  const coinList = allCoins.data!;

  let coinIds: CoinIds | undefined;
  if (includeCoinIds) {
    coinIds = getCoinIds(allCoins.data!);
  }

  return { coinIds, coinList };
};

function getCoinIds(coinList: RelevantCoinListDataType[]): CoinIds {
  const coinIds: CoinIds = {};
  coinList.map((coin) => {
    coinIds[coin.id] = coin.id;
  });

  return coinIds;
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
    volume: number;
    converted_volume: {
      btc: number;
      usd: number;
    };
    trust_score: string;
    bid_ask_spread_percentage: number;
    trade_url: string;
  }[];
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
      cache: "force-cache",
      next: { revalidate: DEFAULT_REVALIDATION },
    }
  )
    .then((res) => {
      if (res.status >= 400)
        throw errorFactory.createFetchError(res.status, res.statusText);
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
  const { coinIds } = await getCoinsListFacade("", true);

  if (!coinIds![coinId])
    return { data: undefined, error: new Error("Not Found") };

  const { data: coinData, error: coinDataError } = await getCoinData(coinId);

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
    cache: "force-cache",
    next: { revalidate: DEFAULT_REVALIDATION },
  })
    .then((res) => {
      if (res.status >= 400)
        throw errorFactory.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((res) => (data = res))
    .catch((err) => (error = err as Error));

  return { data, error };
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

  const globalMetadataPromise = getGolbalMetadata();
  const coinListPromise = getCoinList();

  const { data: globalMetadata, error: globalMetadataError } =
    await globalMetadataPromise;
  if (globalMetadataError)
    return { data: undefined, error: globalMetadataError };
  const { data: coinList, error: coinListError } = await coinListPromise;
  if (coinListError || !coinList)
    return { data: undefined, error: coinListError };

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
