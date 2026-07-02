import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

import { revenueBreakdown } from "../../data/analyticsData";

const COLORS = [
  "#10B981",
  "#06B6D4",
  "#8B5CF6",
  "#F59E0B",
];

const RevenueBreakdown = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Revenue Sources
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Revenue Breakdown
        </h2>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={revenueBreakdown}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={110}
              paddingAngle={4}
            >
              {revenueBreakdown.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index]}
                />
              ))}
            </Pie>

            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-8 space-y-4">
        {revenueBreakdown.map((item, index) => (
          <div
            key={item.name}
            className="flex items-center justify-between rounded-xl bg-[#1D1F24] px-4 py-3"
          >
            <div className="flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: COLORS[index],
                }}
              />

              <span className="text-zinc-300">
                {item.name}
              </span>
            </div>

            <span className="font-semibold">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RevenueBreakdown;