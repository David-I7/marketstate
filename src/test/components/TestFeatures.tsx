"use client";

import {
  Chart as ChartJS,
  LineController,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Plugin,
} from "chart.js";
import { useEffect, useRef } from "react";

ChartJS.register(
  LineController,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement
);

export default function TestChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Create a custom plugin to manually fill the area under the line
    const fillPlugin: Plugin<"line"> = {
      id: "customFillPlugin",
      beforeDraw(chart) {
        const { ctx, chartArea, scales } = chart;
        const dataset = chart.data.datasets[0];

        if (!dataset || !dataset.data || dataset.data.length === 0) return;

        // Extract points from the dataset
        const points = dataset.data.map((value, index) => ({
          x: scales.x.getPixelForValue(index),
          y: scales.y.getPixelForValue(value as number),
        }));

        // Draw a filled path
        ctx.save();
        ctx.fillStyle = "rgba(0, 128, 0, 0.15)"; // Set fill color
        ctx.beginPath();
        ctx.moveTo(points[0].x, chartArea.bottom); // Start at the bottom of the chart
        points.forEach((point) => ctx.lineTo(point.x, point.y)); // Draw line through points
        ctx.lineTo(points[points.length - 1].x, chartArea.bottom); // End at the bottom
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      },
    };

    const chart = new ChartJS(canvasRef.current, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            data: [10, 20, 15, 25, 30, 35, 40],
            borderColor: "rgba(0, 128, 0, 1)", // Line color
            borderWidth: 2,
            fill: false, // Disable built-in fill
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
        scales: {
          x: {
            grid: { display: false },
          },
          y: {
            grid: { color: "rgba(0,0,0,0.1)" },
          },
        },
      },
      plugins: [fillPlugin], // Add the custom plugin
    });

    return () => chart.destroy();
  }, []);

  return <canvas ref={canvasRef} style={{ width: "100%", height: "400px" }} />;
}
