"use client";

import { SleepStats } from "@/lib/sleep-tracker/types";

interface SleepChartProps {
  data: SleepStats[];
  type: "hours" | "quality";
}

export function SleepChart({ data, type }: SleepChartProps) {
  if (data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-muted-foreground">
        No sleep data available
      </div>
    );
  }

  const values = data.map((d) => (type === "hours" ? d.hoursSlept : d.quality));
  const maxValue = type === "hours" ? Math.max(...values, 10) : 5;
  const minValue = 0;
  const range = maxValue - minValue;

  const chartHeight = 200;
  const chartWidth = 500;
  const barWidth = Math.min(60, chartWidth / data.length - 10);
  const barSpacing = 10;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${chartWidth} ${chartHeight + 60}`}
        className="w-full"
        style={{ minWidth: "300px" }}
      >
        {/* Y-axis labels */}
        <text x="10" y="15" className="fill-muted-foreground text-xs">
          {maxValue}
        </text>
        <text x="10" y={chartHeight + 5} className="fill-muted-foreground text-xs">
          {minValue}
        </text>

        {/* Bars */}
        {data.map((item, index) => {
          const value = type === "hours" ? item.hoursSlept : item.quality;
          const barHeight = ((value - minValue) / range) * chartHeight;
          const x = 50 + index * (barWidth + barSpacing);
          const y = chartHeight - barHeight;

          // Color based on quality
          let fillColor = "hsl(var(--primary))";
          if (type === "quality") {
            if (value < 3) fillColor = "hsl(0, 70%, 50%)"; // Red for poor
            else if (value < 4) fillColor = "hsl(40, 70%, 50%)"; // Orange for fair
            else fillColor = "hsl(120, 50%, 45%)"; // Green for good
          }

          return (
            <g key={index}>
              {/* Bar */}
              <rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={fillColor}
                rx="4"
              />

              {/* Value label on top of bar */}
              <text
                x={x + barWidth / 2}
                y={y - 5}
                textAnchor="middle"
                className="fill-foreground text-xs font-medium"
              >
                {value.toFixed(1)}
              </text>

              {/* Date label below bar */}
              <text
                x={x + barWidth / 2}
                y={chartHeight + 20}
                textAnchor="middle"
                className="fill-muted-foreground text-xs"
              >
                {new Date(item.date).toLocaleDateString("en-US", {
                  month: "numeric",
                  day: "numeric",
                })}
              </text>
            </g>
          );
        })}

        {/* Baseline */}
        <line
          x1="40"
          y1={chartHeight}
          x2={chartWidth - 20}
          y2={chartHeight}
          stroke="hsl(var(--border))"
          strokeWidth="1"
        />
      </svg>

      {/* Legend for quality chart */}
      {type === "quality" && (
        <div className="mt-4 flex justify-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded" style={{ backgroundColor: "hsl(0, 70%, 50%)" }} />
            <span>Poor (1-2)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded" style={{ backgroundColor: "hsl(40, 70%, 50%)" }} />
            <span>Fair (3)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="h-3 w-3 rounded" style={{ backgroundColor: "hsl(120, 50%, 45%)" }} />
            <span>Good (4-5)</span>
          </div>
        </div>
      )}
    </div>
  );
}
