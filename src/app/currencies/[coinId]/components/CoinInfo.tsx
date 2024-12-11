import { RelevantCoinData } from "@/lib/coinGecko";
import React, { ReactElement } from "react";
import FilterChipLink from "./FilterChipLink";
import Internet from "@/components/icons/Internet";
import WhitePaper from "@/components/icons/WhitePaper";
import Github from "@/components/icons/Github";
import Reddit from "@/components/icons/Reddit";
import BlockchainExplorers from "./BlockchainExplorers/BlockchainExplorers";

const CRYPTO_CATEGORIES: { [index: string]: string } = {
  "Layer 1 (L1)": "layer-1",
  "Layer 2 (L2)": "layer-2",
  Meme: "meme-token",
  "Smart Contract Platform": "smart-contract-platform",
  "Proof of Stake (PoS)": "proof-of-stake-pos",
  "Proof of Work (PoW)": "proof-of-work-pow",
};
const CONVERTED_CRYPTO_CATEGORIES: { [index: string]: string } = {
  "Layer 1 (L1)": "Layer 1",
  "Layer 2 (L2)": "Layer 2",
  Meme: "Memes",
  "Smart Contract Platform": "Smart Contracts",
  "Proof of Stake (PoS)": "Proof of Stake",
  "Proof of Work (PoW)": "Proof of Work",
};

const CoinInfo = ({ coin }: { coin: RelevantCoinData }) => {
  const coinCategoriesList: ReactElement[] = [];

  coin.categories?.forEach((category) => {
    if (CRYPTO_CATEGORIES[category]) {
      coinCategoriesList.push(
        <FilterChipLink
          key={`${coin.name}_crypto_categories_${category}`}
          link={`/?category=${CRYPTO_CATEGORIES[category]}`}
          label={CONVERTED_CRYPTO_CATEGORIES[category]}
        />
      );
    }
  });

  const explorerNames: string[][] = [];
  const explorers: Set<string> = new Set();
  coin.links.blockchain_site.map((site) => {
    if (site) {
      const name = site.match(/https:\/\/(.*?)\//);
      if (name && !explorers.has(name[1])) {
        explorerNames.push(name);
        explorers.add(name[1]);
      }
    }
  });

  return (
    <section className="mt-8 lg:order-last">
      <h2 className="mb-4 text-xl lg:mb-1">Info</h2>
      <ul className="font-body-s">
        {(coin.links.homepage || coin.links.whitepaper) && (
          <li className="border-b border-outline-varient flex items-center justify-between min-h-14 py-1">
            <div>Website</div>
            <div className="flex gap-2">
              {coin.links.homepage && (
                <FilterChipLink
                  target="_blank"
                  label="Website"
                  leadingIcon={<Internet />}
                  link={coin.links.homepage[0]}
                />
              )}
              {coin.links.whitepaper && (
                <FilterChipLink
                  target="_blank"
                  label="Whitepaper"
                  leadingIcon={<WhitePaper />}
                  link={coin.links.whitepaper}
                />
              )}
            </div>
          </li>
        )}
        {(coin.links.repos_url.github.length || coin.links.subreddit_url) && (
          <li className="border-b border-outline-varient flex items-center justify-between min-h-14 py-1">
            <div>Socials</div>
            <div className="flex gap-2">
              {coin.links.repos_url.github.length > 0 && (
                <FilterChipLink
                  style={{ padding: "0.5rem" }}
                  target="_blank"
                  label={<Github />}
                  link={coin.links.repos_url.github[0]}
                />
              )}
              {coin.links.subreddit_url && (
                <FilterChipLink
                  style={{ padding: "0.5rem" }}
                  target="_blank"
                  label={<Reddit />}
                  link={coin.links.subreddit_url}
                />
              )}
            </div>
          </li>
        )}
        {explorerNames.length > 0 && (
          <li className="border-b border-outline-varient flex items-center min-h-14 py-1 justify-between">
            <div>Explorers</div>
            <BlockchainExplorers
              coinName={coin.name}
              explorerNames={explorerNames}
            />
          </li>
        )}
        {coinCategoriesList.length > 0 && (
          <li className="flex flex-col gap-3 min-h-14 py-1">
            <div>Categories</div>
            <div className="flex gap-2 flex-wrap">{coinCategoriesList}</div>
          </li>
        )}
      </ul>
    </section>
  );
};

export default CoinInfo;
