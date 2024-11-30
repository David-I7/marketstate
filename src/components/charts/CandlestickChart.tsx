import React, { useEffect, useRef } from "react";
import "chartjs-adapter-date-fns";
import { formatCompactNumber, formatCurrencyPlain } from "@/utils/numbers";
import {
  CandlestickController,
  CandlestickElement,
  OhlcController,
  OhlcElement,
} from "chartjs-chart-financial";
import {
  Chart as ChartJS,
  LineController,
  LineElement,
  Tooltip,
  Title,
  Legend,
  Filler,
  CategoryScale,
  LinearScale,
  PointElement,
  TimeScale,
  FinancialParsedData,
} from "chart.js";
import { RelevantCoinData } from "@/lib/coinGecko";
import { CandleStickData, getCandleStickData } from "@/utils/chart";
import format from "date-fns/format";
import { useWindowSizeSsrFalse } from "@/hooks/useWindowSize";

ChartJS.register(
  Tooltip,
  Title,
  LinearScale,
  Filler,
  OhlcController,
  OhlcElement,
  CandlestickController,
  CandlestickElement,
  TimeScale
);

export default function CandlestickChart({
  coin,
  dataType = "price",
}: {
  coin: RelevantCoinData;
  dataType?: "marketcap" | "price";
}) {
  const chartContainer = useRef<HTMLCanvasElement>(null);
  const inRangeSmall = useWindowSizeSsrFalse(640, 0);
  useEffect(() => {
    const chart = new ChartJS(chartContainer.current!, {
      type: "candlestick",
      data: {
        datasets: [
          {
            data: getCandleStickData(coin, dataType),
            borderColor: "rgba(0, 0, 0, 0.5)", // Outline color
            borderWidth: 0,
            backgroundColors: {
              up: dataType === "price" ? "#13BE49" : "#2d5dff",
              down: dataType === "price" ? "#E00033" : "#999999",
              unchanged: dataType === "price" ? "#13BE49" : "#2d5dff",
            },
            borderColors: {
              up: dataType === "price" ? "#13BE49" : "#2d5dff",
              down: dataType === "price" ? "#E00033" : "#999999",
              unchanged: dataType === "price" ? "#13BE49" : "#2d5dff",
            },

            barThickness: inRangeSmall ? 6 : 10,
            minBarLength: 20,
          },
        ],
      },
      options: {
        aspectRatio: 16 / 12,
        responsive: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            position: "nearest",
            padding: 12,
            displayColors: false,
            backgroundColor: "white",
            borderColor: "rgba(0,0,0,0.2)",
            borderWidth: 1,
            titleColor: "#333",
            titleFont: { size: 12, weight: "normal" },
            bodyColor: "#333",
            bodyFont: {
              weight: "bold",
            },

            intersect: true,
            callbacks: {
              label: function (context) {
                let labels: string[] = [];
                const parsedData: CandleStickData & FinancialParsedData =
                  context.parsed as CandleStickData & FinancialParsedData;

                if (dataType === "price") {
                  labels.push(`Open: $${formatCurrencyPlain(parsedData.o)}`);
                  labels.push(`High: $${formatCurrencyPlain(parsedData.h)}`);
                  labels.push(`Low: $${formatCurrencyPlain(parsedData.l)}`);
                  labels.push(`Close: $${formatCurrencyPlain(parsedData.c)}`);
                } else {
                  labels.push(`Open: $${formatCompactNumber(parsedData.o)}`);
                  labels.push(`High: $${formatCompactNumber(parsedData.h)}`);
                  labels.push(`Low: $${formatCompactNumber(parsedData.l)}`);
                  labels.push(`Close: $${formatCompactNumber(parsedData.c)}`);
                }
                return labels;
              },
            },
          },
        },
        scales: {
          x: {
            type: "time",
            time: {
              tooltipFormat: "d MMM",
            },

            grid: {
              display: false,
            },
            ticks: {
              align: "start",
              maxTicksLimit: 7,
              callback(tickValue, index, ticks) {
                return format(tickValue, "d MMM");
              },
            },
          },
          y: {
            position: "right",
            grid: {
              color: "rgba(0,0,0,0.05)",
            },

            ticks: {
              display: inRangeSmall ? false : true,
              maxTicksLimit: 6,
              align: "center",
              callback(tickValue, index, ticks) {
                if ((tickValue as number) >= 1)
                  return `$${formatCompactNumber(tickValue as number)}`;
                else return `$${formatCurrencyPlain(tickValue as number)}`;
              },
            },
          },
        },
      },
    });

    return () => chart.destroy();
  }, [inRangeSmall, dataType]);

  return (
    <div className="min-w-[320px] aspect-[16/12]">
      <canvas id="chartContainer" ref={chartContainer}></canvas>
    </div>
  );
}
