"use client";

import { useEffect, useRef } from "react";
import { Chart, RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, ChartDataset } from "chart.js";
import { DimensionScore } from "@/types";

Chart.register(RadarController, RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

interface RadarChartProps {
  dimensions: DimensionScore[];
  previousDimensions?: DimensionScore[];
}

export function RadarChart({ dimensions, previousDimensions }: RadarChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const chartRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const isDark = document.documentElement.classList.contains("dark");
    const gridColor = isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(124, 58, 237, 0.1)";
    const textColor = isDark ? "rgba(255, 255, 255, 0.6)" : "rgba(31, 27, 46, 0.7)";

    const datasets: ChartDataset<"radar">[] = [
      {
        label: "本次",
        data: dimensions.map((d) => d.score),
        backgroundColor: "rgba(124, 58, 237, 0.2)",
        borderColor: "rgba(124, 58, 237, 1)",
        pointBackgroundColor: "rgba(124, 58, 237, 1)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgba(124, 58, 237, 1)",
        borderWidth: 2,
        fill: true,
      },
    ];

    if (previousDimensions) {
      datasets.push({
        label: "上次",
        data: previousDimensions.map((d) => d.score),
        backgroundColor: "rgba(148, 163, 184, 0.1)",
        borderColor: "rgba(148, 163, 184, 0.7)",
        pointBackgroundColor: "rgba(148, 163, 184, 0.7)",
        pointBorderColor: "#fff",
        borderWidth: 2,
        borderDash: [5, 5],
        fill: true,
      });
    }

    chartRef.current = new Chart(canvasRef.current, {
      type: "radar",
      data: {
        labels: dimensions.map((d) => d.name),
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            min: 0,
            max: 25,
            ticks: {
              stepSize: 5,
              color: textColor,
              backdropColor: "transparent",
            },
            grid: {
              color: gridColor,
            },
            angleLines: {
              color: gridColor,
            },
            pointLabels: {
              color: textColor,
              font: {
                size: 12,
                weight: 500,
              },
            },
          },
        },
        plugins: {
          legend: {
            display: !!previousDimensions,
            position: "top",
            labels: { color: textColor },
          },
          tooltip: {
            callbacks: {
              label: (context) => `${context.dataset.label}: ${context.raw} / 25`,
            },
          },
        },
      },
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, [dimensions, previousDimensions]);

  return (
    <div className="relative h-64 w-full sm:h-72">
      <canvas ref={canvasRef} />
    </div>
  );
}
