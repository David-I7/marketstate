import React, { useEffect, useRef } from "react";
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
} from "chart.js";
import { RelevantCoinData } from "@/lib/coinGecko";

ChartJS.register(
  LineController,
  LineElement,
  Tooltip,
  Title,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  Filler,
  OhlcController,
  OhlcElement,
  CandlestickController,
  CandlestickElement
);

const startingDate = new Date();
const oneDay = new Date(new Date().setHours(new Date().getHours() + 24));
const twoDay = new Date(new Date().setHours(new Date().getHours() + 48));
const threeDay = new Date(new Date().setHours(new Date().getHours() + 72));
const fourDay = new Date(new Date().setHours(new Date().getHours() + 96));

export default function CandlestickChart({ coin }: { coin: RelevantCoinData }) {
  const chartContainer = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const chart = new ChartJS(chartContainer.current!, {
      type: "candlestick",
      data: {
        labels: ["Mon", "Tue"], // X-axis labels
        datasets: [
          {
            data: [
              { x: startingDate, o: 70, h: 75, l: 65, c: 72 }, // Open, High, Low, Close
              { x: oneDay, o: 72, h: 80, l: 68, c: 77 },
              { x: twoDay, o: 77, h: 85, l: 72, c: 78 },
              { x: threeDay, o: 78, h: 82, l: 75, c: 80 },
              { x: fourDay, o: 80, h: 88, l: 78, c: 86 },
            ],
            borderColor: "rgba(0, 0, 0, 0.5)", // Outline color
            borderWidth: 0,
            backgroundColors: {
              up: "green",
              down: "red",
              unchanged: "grey",
            },
            borderColors: {
              up: "green",
              down: "red",
              unchanged: "grey",
            },
            pointStyle: "circle",
            barThickness: 10,
            // color: {
            //   up: "rgba(75, 192, 192, 0.8)", // Upward candle color
            //   down: "rgba(255, 99, 132, 0.8)", // Downward candle color
            //   unchanged: "rgba(234, 236, 244, 0.8)", // Unchanged color
            // },
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            intersect: true,
            position: "nearest",
            // callbacks: {
            //   label: (context) => {
            //     const { o, h, l, c } = context.raw as {
            //       o: number;
            //       h: number;
            //       l: number;
            //       c: number;
            //     };
            //     return `Open: ${o}, High: ${h}, Low: ${l}, Close: ${c}`;
            //   },
            // },
          },
        },
        scales: {
          x: {
            type: "linear",
          },
          y: {
            type: "linear",
          },
        },
      },
    });

    return () => chart.destroy();
  });

  return <canvas id="chartContainer" ref={chartContainer}></canvas>;
}
