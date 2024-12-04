import React, { useEffect, useRef, useState } from "react";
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
  Tooltip,
  Title,
  Filler,
  LinearScale,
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
  timeframe = "7d",
}: {
  coin: RelevantCoinData;
  dataType?: "marketcap" | "price";
  timeframe?: "24h" | "7d";
}) {
  const candlestickChart = useRef<HTMLCanvasElement>(null);
  const inRangeSmall = useWindowSizeSsrFalse(504, 0);
  useEffect(() => {
    const chartRef = candlestickChart.current!;

    const chart = new ChartJS(chartRef, {
      type: "candlestick",
      data: {
        datasets: [
          {
            data: getCandleStickData(coin, dataType, timeframe),
            borderColor: "rgba(0, 0, 0, 0.5)",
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
          },
        ],
      },
      options: {
        responsive: true,
        onResize(chart, size) {
          // console.log(chart, size);
          const chartConfig = chart.config as any;

          // if (size.width <= 480) {
          //   chart.config.options!.aspectRatio = 16 / 12;
          //   chart.config.options!.scales!.y!.display = false;
          // } else {
          //   chart.config.options!.aspectRatio = 16 / 9;
          //   chart.config.options!.scales!.y!.display = true;
          // }

          if (timeframe == "24h") {
            if (size.width >= 640) {
              chartConfig["data"]["datasets"][0].barThickness = 32;
            } else if (size.width > 480 && size.width < 640) {
              chartConfig["data"]["datasets"][0].barThickness = 24;
            } else {
              chartConfig["data"]["datasets"][0].barThickness = 16;
            }
          } else if (timeframe === "7d") {
            if (size.width >= 640) {
              chartConfig["data"]["datasets"][0].barThickness = 12;
            } else if (size.width > 480 && size.width < 640) {
              chartConfig["data"]["datasets"][0].barThickness = 8;
            } else {
              chartConfig["data"]["datasets"][0].barThickness = 5;
            }
          }
        },
        aspectRatio: getChartAspectRatio(inRangeSmall),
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
              tooltipFormat: "d MMM                         h:mm a",
            },

            grid: {
              display: false,
            },
            ticks: {
              align: "start",
              maxTicksLimit: 7,
              callback(tickValue, index, ticks) {
                if (timeframe === "24h") {
                  return format(tickValue, "h:mm a");
                }

                return format(tickValue, "d MMM");
              },
            },
          },
          y: {
            display: showTicks(inRangeSmall),
            position: "right",
            grid: {
              color: "rgba(0,0,0,0.05)",
            },

            ticks: {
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

    return () => {
      chart.destroy();
    };
  }, [inRangeSmall, dataType, timeframe]);

  return (
    <div className="min-w-72 aspect-[16/12] w-full [@media(min-width:504px)]:aspect-video">
      <canvas
        className="min-w-full"
        id="candlestickChart"
        ref={candlestickChart}
      ></canvas>
    </div>
  );
}

function getChartAspectRatio(inRangeSmall: boolean): number {
  if (inRangeSmall) return 16 / 12;
  return 16 / 9;
}

function showTicks(inRangeSmall: boolean): boolean {
  if (inRangeSmall) return false;
  return true;
}
