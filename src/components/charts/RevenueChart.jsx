import { useState } from "react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  Tooltip,
} from "recharts";

import { revenueData } from "../../data/chartData";

import ChartHeader from "./ChartHeader";
import CustomTooltip from "./CustomTooltip";

const RevenueChart = () => {
  const [timeframe, setTimeframe] = useState("1Y");

  return (
    <section className="rounded-3xl border border-white/5 bg-[#181A20] p-8">
      <ChartHeader
        timeframe={timeframe}
        setTimeframe={setTimeframe}
      />

      <div className="h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient
                id="gradientRevenue"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="#10B981"
                  stopOpacity={0.45}
                />

                <stop
                  offset="95%"
                  stopColor="#10B981"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#27272A"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fill: "#71717A" }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              dataKey="revenue"
              stroke="#10B981"
              strokeWidth={3}
              fill="url(#gradientRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default RevenueChart;