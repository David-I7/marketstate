import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import AboutReadMore from "./AboutReadMore";

const AboutCoin = ({ coin }: { coin: RelevantCoinData }) => {
  console.log(coin.description);
  if (!coin["description"] || !coin["description"]["en"]) return;

  const paragraphs = coin["description"]["en"].split("\n\r\n");
  console.log(paragraphs);
  return (
    <section className="mt-8 font-body-s">
      <h2 className="mb-4">About {coin.name}</h2>
      <AboutReadMore>
        {paragraphs.map((paragraph, index) => {
          return (
            <p
              className="mb-6"
              key={`pargraph-${index}`}
              dangerouslySetInnerHTML={{ __html: paragraph }}
            ></p>
          );
        })}
      </AboutReadMore>
    </section>
  );
};

export default AboutCoin;
