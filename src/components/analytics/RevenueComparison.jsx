import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import { revenueExpenseData } from "../../data/analyticsData";

const RevenueComparison = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Financial Performance
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Revenue vs Expenses
        </h2>
      </div>

      <div className="h-[420px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueExpenseData}>
            <defs>
              <linearGradient id="revenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="expense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#27272A" vertical={false} />

            <XAxis
              dataKey="month"
              tick={{ fill: "#71717A" }}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip />

            <Legend />

            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              fill="url(#revenue)"
              strokeWidth={3}
            />

            <Area
              type="monotone"
              dataKey="expenses"
              stroke="#8B5CF6"
              fill="url(#expense)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default RevenueComparison;