"use client";

import { getChartColor, getDailyLabels, getStepSize } from "@/utils/chart";
import {
  Chart as ChartJS,
  LineController,
  LineElement,
  Tooltip,
  Title,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  TooltipModel,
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
  PointElement
);

export default function LineChart({
  sparklineData,
}: {
  sparklineData: number[];
}) {
  const chartContainer = useRef<HTMLCanvasElement>(null);
  console.log(sparklineData.length);
  useEffect(() => {
    const chart = new ChartJS(chartContainer.current!, {
      type: "line",
      data: {
        labels: getDailyLabels(sparklineData),
        datasets: [
          {
            data: sparklineData,
            pointBackgroundColor: "red",
            pointBorderColor: "",
            pointStyle: "circle",
            borderColor: getChartColor(sparklineData),
            borderWidth: 1,
          },
          // {
          //   data: sparklineData,
          //   pointBackgroundColor: "orange",
          //   pointBorderColor: "",
          //   pointStyle: "circle",
          //   borderColor: getChartColor(sparklineData),
          //   borderWidth: 1,
          // },
        ],
      },
      options: {
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            usePointStyle: true,
            position: "nearest",
            intersect: false,
            callbacks: {
              label: function (context) {
                console.log(context.dataset);
                return `BTC Price: $${Math.round(context.raw as number)}`;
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
              autoSkip: true,
              maxTicksLimit: 7,
              sampleSize: 7,
            },
          },

          y: {
            position: "right",
            grid: {
              color: "rgba(0,0,0,0.05)",
            },
            ticks: {
              stepSize: getStepSize(sparklineData),
              align: "inner",
              callback: function (value, index, values) {
                // Custom formatting function for y-axis labels
                return `$${value}`;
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
