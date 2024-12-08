import { RelevantCoinData } from "@/lib/coinGecko";
import React from "react";
import AboutReadMore from "./AboutReadMore";

const AboutCoin = ({ coin }: { coin: RelevantCoinData }) => {
  if (!coin["description"] || !coin["description"]["en"]) return;

  const paragraphs = coin["description"]["en"].split("\n\r\n");

  return (
    <section className="mt-8 font-body-s">
      <h2 className="mb-4 text-xl">About This Coin</h2>
      <AboutReadMore>
        {paragraphs.map((paragraph, index) => {
          if (!paragraph.length) return;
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
