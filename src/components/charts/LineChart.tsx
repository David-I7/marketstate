"use client";

import { useWindowSizeSsrFalse } from "@/hooks/useWindowSize";
import { RelevantCoinData } from "@/lib/coinGecko";
import { getChartLabels, getSparklineData } from "@/utils/chart";
import { formatCompactNumber, formatCurrencyPlain } from "@/utils/numbers";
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
  ChartArea,
  BubbleDataPoint,
  Point,
  ChartTypeRegistry,
  ChartData,
  CoreScaleOptions,
  Scale,
  Plugin,
  FinancialDataPoint,
} from "chart.js";
import { useRef, useEffect } from "react";

ChartJS.register(
  LineController,
  LineElement,
  Tooltip,
  Title,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler
);

function getFormatedText(
  dataType: "marketcap" | "price",
  targetText: number
): string {
  if (dataType === "price") {
    return targetText < 1
      ? `$${formatCurrencyPlain(targetText)}`
      : `$${formatCurrencyPlain(targetText, 0, 0)}`;
  } else {
    return `$${formatCompactNumber(targetText)}`;
  }
}

function getGradient(
  ctx: CanvasRenderingContext2D,
  chartArea: ChartArea,
  data: ChartData<
    keyof ChartTypeRegistry,
    (
      | number
      | [number, number]
      | Point
      | BubbleDataPoint
      | FinancialDataPoint
      | null
    )[],
    unknown
  >,
  scales: {
    [key: string]: Scale<CoreScaleOptions>;
  }
) {
  const { bottom } = chartArea;
  const { y } = scales;
  const gradientBorder = ctx.createLinearGradient(0, 0, 0, bottom);
  let shift = y.getPixelForValue(data.datasets[0].data[0] as number) / bottom;
  if (shift > 1) {
    shift = 1;
  } else if (shift < 0) {
    shift = 0;
  }
  gradientBorder.addColorStop(0, "#13BE49");
  gradientBorder.addColorStop(shift, "#13BE49");
  gradientBorder.addColorStop(shift, "#E00033");
  gradientBorder.addColorStop(1, "#E00033");
  return gradientBorder;
}

const openPrice = (
  dataType: "marketcap" | "price" = "price",
  coinSymbol: string
): Plugin<"line"> => {
  return {
    id: "openPrice",
    afterEvent(chart, args) {
      const { event } = args;
      const {
        ctx,
        scales: { y: yScale },
        data,
        chartArea: { left },
      } = chart;
      if (!event) return;

      const { x, y } = event; //Mouse coordinates

      if (!x || !y) return;

      //Rectangle Bounds

      //text size
      ctx.font = "10px Inter";
      const firstDatapoint = data.datasets[0].data[0] as number;
      const text = getFormatedText(dataType, firstDatapoint);
      const textMetrics = ctx.measureText(text);
      const textWidth = textMetrics.width;

      const padding = 8;

      const rectWidth = textWidth + padding * 2;
      const rectHeight = 24;
      const rectX = left + 16;
      const rectY = yScale.getPixelForValue(firstDatapoint) - rectHeight / 2;

      const isHovering =
        x >= rectX &&
        x <= rectX + rectWidth &&
        y >= rectY &&
        y <= rectY + rectHeight;

      chart.draw();

      if (isHovering) {
        ctx.save();

        ctx.font = "10px Inter";
        const tooltipText = `${coinSymbol.toUpperCase()}'s opening ${
          dataType === "marketcap" ? "Market Cap" : "Price"
        }`;
        const tooltipTextMetrics = ctx.measureText(tooltipText);
        const tooltipTextWidth = tooltipTextMetrics.width;

        const tooltipWidth = tooltipTextWidth + padding * 2;
        const tooltipHeight = rectHeight;
        const tooltipX = rectX + rectWidth + padding;
        const tooltipY = rectY;

        // Draw a tooltip
        ctx.fillStyle = "white";
        ctx.fillRect(tooltipX, tooltipY, tooltipWidth, tooltipHeight);

        ctx.strokeStyle = "rgba(0,0,0,0.2)";
        ctx.strokeRect(tooltipX, tooltipY, tooltipWidth, tooltipHeight);
        ctx.stroke();

        ctx.fillStyle = "#333";

        ctx.fillText(
          tooltipText,
          tooltipX + tooltipWidth / 2,
          tooltipY + tooltipHeight / 2
        );
        ctx.restore();
      }
    },
    afterDatasetDraw(chart) {
      const {
        ctx,
        data,
        chartArea: { left, right },
        scales: { y },
      } = chart;

      ctx.save();
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 4]);
      ctx.strokeStyle = "#999";
      ctx.moveTo(left, y.getPixelForValue(data.datasets[0].data[0] as number));
      ctx.lineTo(right, y.getPixelForValue(data.datasets[0].data[0] as number));
      ctx.stroke();
      ctx.closePath();

      //text size
      ctx.font = "10px Inter";
      const firstDatapoint = data.datasets[0].data[0] as number;
      const text = getFormatedText(dataType, firstDatapoint);
      const textMetrics = ctx.measureText(text);
      const textWidth = textMetrics.width;

      const padding = 8;

      const rectWidth = textWidth + padding * 2;
      const rectHeight = 24;
      const rectX = left + 16;
      const rectY =
        y.getPixelForValue(data.datasets[0].data[0] as number) - rectHeight / 2;

      //add stoke
      ctx.beginPath();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "#999";
      ctx.strokeRect(rectX, rectY, rectWidth, rectHeight);

      //add fill
      ctx.fillStyle = "#ffffff90";
      ctx.fillRect(rectX, rectY, rectWidth, rectHeight);
      ctx.closePath();
      ctx.setLineDash([]);

      // Add text inside the rectangle
      ctx.fillStyle = "#333";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(
        text,
        rectX + rectWidth / 2, // X position (center of rectangle)
        rectY + rectHeight / 2 // Y position (center vertically)
      );
    },
  };
};

export default function LineChart({
  coin,
  timeframe = "7d",
  dataType = "price",
}: {
  coin: RelevantCoinData;
  timeframe?: "24h" | "7d";
  dataType?: "marketcap" | "price";
}) {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const inRangeSmall = useWindowSizeSsrFalse(640, 0);
  useEffect(() => {
    const ctx = chartRef.current!.getContext("2d")!;

    // Create gradients
    const createAboveGradient = (ctx: CanvasRenderingContext2D) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      gradient.addColorStop(0, "#13BE4960");
      gradient.addColorStop(1, "#13BE4910");
      return gradient;
    };

    const marketCapGradient = (ctx: CanvasRenderingContext2D) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      gradient.addColorStop(0, "#2d5dff60");
      gradient.addColorStop(1, "#2d5dff10");
      return gradient;
    };

    const createBelowGradient = (ctx: CanvasRenderingContext2D) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      gradient.addColorStop(0, "#E0003310");
      gradient.addColorStop(1, "#E0003360");
      return gradient;
    };

    const aboveGradient = createAboveGradient(ctx);
    const belowGradient = createBelowGradient(ctx);

    const chartData = getSparklineData(dataType, timeframe, coin);

    const chart = new ChartJS(chartRef.current!, {
      type: "line",
      data: {
        labels: getChartLabels(dataType, timeframe, coin),

        datasets: [
          {
            data: chartData,
            backgroundColor:
              dataType === "marketcap" ? marketCapGradient(ctx) : "",
            pointRadius: 0,
            pointHitRadius: 10,
            pointBackgroundColor: "transparent",
            pointHoverBorderWidth: 6,
            pointHoverRadius: 2,
            fill:
              dataType === "price"
                ? {
                    target: {
                      value: chartData[0],
                    },
                    above: aboveGradient,
                    below: belowGradient,
                  }
                : {
                    target: "origin",
                  },

            borderColor: (context) => {
              if (dataType === "marketcap") return "#2d5dff";

              const chart = context.chart;
              const { ctx, chartArea, data, scales } = chart;
              if (!chartArea) return undefined;
              return getGradient(ctx, chartArea, data, scales);
            },
            borderWidth: 3,
            tension: 0.3,
            animation: false,
          },
        ],
      },
      plugins: [openPrice(dataType, coin.symbol)],
      options: {
        aspectRatio: 16 / 9,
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
                if (dataType === "marketcap") {
                  return `${coin.symbol.toUpperCase()} Market Cap: $${formatCompactNumber(
                    context.raw as number
                  )}`;
                }
                return `${coin.symbol.toUpperCase()} Price: $${formatCurrencyPlain(
                  context.raw as number
                )}`;
              },
            },
          },
        },
        scales: {
          x: {
            // Use "linear" for continuous numeric data or "time" for dates
            grid: {
              display: false,
            },
            ticks: {
              maxTicksLimit: inRangeSmall ? 3 : 7,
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
              align: "inner",
              callback: function (value, index, values) {
                // Custom formatting function for y-axis labels
                if ((value as number) >= 1)
                  return `$${formatCompactNumber(value as number)}`;
                else return `$${formatCurrencyPlain(value as number)}`;
              },
            },
          },
        },
      },
    });

    const handleResize = () => {
      if (inRangeSmall) {
        chart.options.scales!.y!.ticks!.display = false;
        chart.options.scales!.x!.ticks!.maxTicksLimit! = 3;
      } else {
        chart.options.scales!.y!.ticks!.display = true;
        chart.options.scales!.x!.ticks!.maxTicksLimit! = 7;
      }
    };
    handleResize();

    return () => chart.destroy();
  }, [inRangeSmall, timeframe, dataType]);

  return (
    <div className="min-w-72 aspect-video">
      <canvas id="chartRef" ref={chartRef}></canvas>
    </div>
  );
}
