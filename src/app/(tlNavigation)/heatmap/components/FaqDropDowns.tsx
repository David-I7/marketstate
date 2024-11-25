"use client";
import DropDown from "@/components/buttons/DropDown";
import React, { useState } from "react";

const FaqDropDowns = () => {
  const [insightsDropDownVisibility, setInsightsDropDownVisibility] =
    useState<boolean>(false);
  const [importanceDropDownVisibility, setImportanceDropDownVisibility] =
    useState<boolean>(false);

  const insightsId = "insights_from_heatmap_dropdown";
  const importnaceId = "importance_of_heatmap_dropdown";

  const toggleInsightsVisibility = () => {
    setInsightsDropDownVisibility(!insightsDropDownVisibility);
  };
  const toggleImportanceVisibility = () => {
    setImportanceDropDownVisibility(!importanceDropDownVisibility);
  };
  return (
    <div className="flex flex-col gap-2 mt-6">
      <DropDown
        id={insightsId}
        toggleVisibility={toggleInsightsVisibility}
        isOpen={insightsDropDownVisibility}
        label="What Insights Can a Crypto Heatmap Provide?"
        style={{
          width: "100%",
          height: "3.375rem",
          paddingInline: "0.75rem",
        }}
      >
        <div className="bg-surface-container-normal flex flex-col gap-[21px] px-3 font-body-s">
          <p>
            A live crypto heatmap provides real-time updates on the performance
            of various cryptocurrencies. It's a dynamic tool that changes as
            market conditions fluctuate. This real-time data can offer valuable
            insights for traders and investors.
          </p>
          <p>
            For instance, a live crypto heatmap can help identify which
            cryptocurrencies are experiencing significant price movements at any
            given moment. This can be useful for short-term traders looking for
            quick profit opportunities. It can also help long-term investors
            monitor the performance of their portfolio and make adjustments as
            needed.
          </p>
          <p>
            Additionally, a live crypto heatmap can provide a sense of the
            overall market sentiment. If the heatmap is predominantly warm, it
            could indicate a bullish market, while a predominantly cool heatmap
            could suggest a bearish market. However, as always, these insights
            should be used in conjunction with other research and analysis
            tools.
          </p>
        </div>
      </DropDown>
      <DropDown
        id={importnaceId}
        toggleVisibility={toggleImportanceVisibility}
        isOpen={importanceDropDownVisibility}
        label="What is the importance of a Crypto Heatmap?"
        style={{ width: "100%", height: "3.375rem", paddingInline: "0.75rem" }}
      >
        <div className="bg-surface-container-normal flex flex-col gap-[21px]  px-3 font-body-s">
          <p>
            A crypto heatmap is a visual representation of the performance of
            various cryptocurrencies.It uses different colors to indicate the
            rise or fall in the value of these digital assets over a specific
            period. The warmer the color, the higher the price movement, and
            vice versa.It's a quick and easy way to understand the market
            dynamics at a glance.
          </p>
          <p>
            Crypto heatmaps are particularly useful for traders and investors
            who need to monitor the market's pulse. They provide a snapshot of
            market activity, helping users identify trends and patterns. This
            information can be crucial in making informed decisions about
            buying, selling, or holding a particular cryptocurrency.
          </p>
          <p>
            However, it's important to note that while crypto heatmaps can
            provide valuable insights, they should not be the sole basis for
            investment decisions. It's always advisable to conduct thorough
            research and consider multiple sources of information before making
            any investment decisions in the volatile world of
            cryptocurrencies.For instance, a live crypto heatmap can help
            identify which cryptocurrencies are experiencing significant price
            movements at any given moment. This can be useful for short-term
            traders looking for quick profit opportunities. It can also help
            long-term investors monitor the performance of their portfolio and
            make adjustments as needed.
          </p>
          <p>
            Additionally, a live crypto heatmap can provide a sense of the
            overall market sentiment. If the heatmap is predominantly warm, it
            could indicate a bullish market, while a predominantly cool heatmap
            could suggest a bearish market. However, as always, these insights
            should be used in conjunction with other research and analysis
            tools.
          </p>
        </div>
      </DropDown>
    </div>
  );
};

export default FaqDropDowns;
