import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  Tooltip,
} from "recharts";

import { customerGrowth } from "../../data/analyticsData";

const GrowthChart = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Growth
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Customer Growth
        </h2>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={customerGrowth}>
            <CartesianGrid
              stroke="#27272A"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#71717A",
              }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="customers"
              stroke="#8B5CF6"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default GrowthChart;