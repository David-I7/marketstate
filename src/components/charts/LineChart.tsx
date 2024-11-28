"use client";

import { RelevantCoinData } from "@/lib/coinGecko";
import { getDailyLabels } from "@/utils/chart";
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
  const shift = y.getPixelForValue(data.datasets[0].data[0] as number) / bottom;

  gradientBorder.addColorStop(0, "#13BE49");
  gradientBorder.addColorStop(shift, "#13BE49");
  gradientBorder.addColorStop(shift, "#E00033");
  gradientBorder.addColorStop(1, "#E00033");
  return gradientBorder;
}

const dottedLine: Plugin<"line"> = {
  id: "dottedLine",
  beforeDatasetDraw(chart) {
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
    ctx.setLineDash([]);
  },
};

export default function LineChart({ coin }: { coin: RelevantCoinData }) {
  const chartContainer = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = chartContainer.current!.getContext("2d")!;

    // Create gradients
    const createAboveGradient = (ctx: CanvasRenderingContext2D) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      gradient.addColorStop(0, "#13BE4950");
      gradient.addColorStop(1, "#13BE4910");
      return gradient;
    };

    const createBelowGradient = (ctx: CanvasRenderingContext2D) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, ctx.canvas.height);
      gradient.addColorStop(0, "#E0003310");
      gradient.addColorStop(1, "#E0003350");
      return gradient;
    };

    const aboveGradient = createAboveGradient(ctx);
    const belowGradient = createBelowGradient(ctx);

    const chart = new ChartJS(chartContainer.current!, {
      type: "line",
      data: {
        labels: getDailyLabels(coin.market_data.sparkline_7d.price),
        datasets: [
          {
            data: coin.market_data.sparkline_7d.price,
            backgroundColor: "red",
            pointRadius: 0,
            pointHitRadius: 10,
            pointBackgroundColor: "transparent",
            pointHoverBorderWidth: 6,
            pointHoverRadius: 2,
            fill: {
              target: { value: coin.market_data.sparkline_7d.price[0] },
              above: aboveGradient,
              below: belowGradient,
            },
            borderColor: (context) => {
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
      plugins: [dottedLine],
      options: {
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
              maxTicksLimit: 7,
            },
          },

          y: {
            position: "right",
            grid: {
              color: "rgba(0,0,0,0.05)",
            },
            ticks: {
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

    return () => chart.destroy();
  });

  return <canvas id="chartContainer" ref={chartContainer}></canvas>;
}
