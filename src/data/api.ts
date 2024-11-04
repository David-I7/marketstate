const API_ENDPOINTS = {
  globalMetadata: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/global-metrics/quotes/latest`,
  fearAndGreed: `${process.env.NEXT_PUBLIC_ALTERNATIVE_ME_API_URL}`,
  exchangeIds: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/exchange/map`,
  exchangeData: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/exchange/info`,
  heatmap: `${process.env.NEXT_PUBLIC_CG_API_URL}/v1/exchange/global`,
  trending: `${process.env.NEXT_PUBLIC_CG_API_URL}/search/trending`,
  coinList: `${process.env.NEXT_PUBLIC_CG_API_URL}/coins/markets`,
  coin: `${process.env.NEXT_PUBLIC_CG_API_URL}/coins/{id}`,
  nftIds: `${process.env.NEXT_PUBLIC_CG_API_URL}/nfts/list`,
  nftData: `${process.env.NEXT_PUBLIC_CG_API_URL}/nfts/{id}`,
  search: `${process.env.NEXT_PUBLIC_CG_API_URL}/search`,
  categoryFilter: `${process.env.NEXT_PUBLIC_CG_API_URL}/coins/markets`,
};

export default API_ENDPOINTS;

export const DEFAULT_REVALIDATION: number = 3600 * 24 * 7 * 4; //28 days;

export const DEFAULT_TOTAL_RESULTS = 250;

export const CACHE_KEYS = {
  fearAndGreed: "ALTERNATIVE_ME",
  globalMetadata: "GLOBAL_METADATA",
  exchangeIds: "EXCHANGE_IDS",
  exchangeData: "EXCHANGE_DATA",
  heatmap: "HEATMAP",
  coinList: "COINLIST",
  nfts: "NFTS",
  search: "SEARCH",
  trending: "TRENDING",
};
