import { getNFTDataFacade } from "@/lib/coinGecko";
import { promiseAll } from "@/utils/devUtlis";
import React from "react";
import Card from "./Card";
import CardBanner from "./CardBanner";
import CardProfileImage from "./CardProfileImage";
import CardStats from "./CardStats";
import CardContent from "./CardContent";
import CardIndetifier from "./CardIndetifier";
import CardDynamicMetrics from "./CardDynamicMetrics";

const NFTCardData = async () => {
  const { data, error } = await getNFTDataFacade();
  if (error) throw error;

  return (
    <section className="main-max">
      <ol className="flex justify-center gap-x-4 gap-y-8 flex-wrap">
        {data?.map((nft, index) => (
          <li key={`nft_card_${nft.id}`}>
            <Card>
              <CardBanner imgSrc={nft.banner_image}>
                <CardProfileImage
                  imgSrc={nft.image.small}
                  alt={`${nft.name} logo`}
                />
              </CardBanner>
              <CardStats
                owners={nft.number_of_unique_addresses}
                totalSupply={nft.total_supply}
              />
              <CardContent>
                <CardIndetifier name={nft.name} rank={index + 1} />
                <CardDynamicMetrics nftData={nft} />
              </CardContent>
            </Card>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default NFTCardData;
