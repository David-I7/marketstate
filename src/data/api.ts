const API_ENDPOINTS = {
  globalMetadata: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/global-metrics/quotes/latest`,
  fearAndGreed: `${process.env.NEXT_PUBLIC_ALTERNATIVE_ME_API_URL}`,
  exchangeIds: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/exchange/map`,
  exchangeData: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/exchange/info`,
  heatmap: `${process.env.NEXT_PUBLIC_CG_API_URL}/v1/exchange/global`,
  trending: `${process.env.NEXT_PUBLIC_CG_API_URL}/search/trending`,
  coinList: `${process.env.NEXT_PUBLIC_CG_API_URL}/coins/markets`,
  coin: `${process.env.NEXT_PUBLIC_CG_API_URL}/coins`,
  nftIds: `${process.env.NEXT_PUBLIC_CG_API_URL}/nfts/list`,
  nftData: `${process.env.NEXT_PUBLIC_CG_API_URL}/nfts`,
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
  nftData: "NFT_DATA",
  nftIds: "NFT_IDS",
  search: "SEARCH",
  trending: "TRENDING",
  coinIds: "COIN_IDS",
};

export type Category = {
  id: string;
};

export const CRYPTO_CATEGORIES = {
  "Layer 1": { id: "layer-1" } as Category,
  "Layer 2": { id: "layer-2" } as Category,
  Memes: { id: "meme-token" } as Category,
  "Smart Contracts": {
    id: "smart-contract-platform",
  } as Category,
  "Proof of Stake": { id: "proof-of-stake-pos" } as Category,
  "Proof of Work": { id: "proof-of-work-pow" } as Category,
};

export const nftChainsMap = {
  ethereum: "",
  bitcoin: "",
  solana: "",
  matic: "",
};
