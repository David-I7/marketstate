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

export const nativeCurrencySymbolImageMap = {
  ETH: "https://coin-images.coingecko.com/coins/images/279/large/ethereum.png?1696501628",
  BTC: "https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png?1696501400",
  SOL: "https://coin-images.coingecko.com/coins/images/4128/large/solana.png?1718769756",
  BNB: "https://coin-images.coingecko.com/coins/images/825/large/bnb-icon2_2x.png?1696501970",
  AVAX: "https://coin-images.coingecko.com/coins/images/12559/large/Avalanche_Circle_RedWhite_Trans.png?1696512369",
  DOGE: "https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png?1696501409",
  SHIB: "https://coin-images.coingecko.com/coins/images/11939/large/shiba.png?1696511800",
  ADA: "https://coin-images.coingecko.com/coins/images/975/large/cardano.png?1696502090",
  TRX: "https://coin-images.coingecko.com/coins/images/1094/large/tron-logo.png?1696502193",
  SUI: "https://coin-images.coingecko.com/coins/images/26375/large/sui-ocean-square.png?1727791290",
  PEPE: "https://coin-images.coingecko.com/coins/images/29850/large/pepe-token.jpeg?1696528776",
  DOT: "https://coin-images.coingecko.com/coins/images/12171/large/polkadot.png?1696512008",
  STX: "https://coin-images.coingecko.com/coins/images/2069/large/Stacks_Logo_png.png?1709979332",
  POL: "https://coin-images.coingecko.com/coins/images/32440/large/polygon.png?1698233684",
};
