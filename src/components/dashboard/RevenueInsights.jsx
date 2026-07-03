import {
  TrendingUp,
  TrendingDown,
  DollarSign,
} from "lucide-react";

const insights = [
  {
    title: "Highest Growth",
    value: "Enterprise",
    icon: TrendingUp,
    color: "text-emerald-400",
  },
  {
    title: "Highest Cost",
    value: "Infrastructure",
    icon: TrendingDown,
    color: "text-rose-400",
  },
  {
    title: "Average MRR",
    value: "$48,920",
    icon: DollarSign,
    color: "text-cyan-400",
  },
];

const RevenueInsights = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <h2 className="text-2xl font-bold">
        Revenue Insights
      </h2>

      <div className="mt-8 space-y-5">
        {insights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-2xl bg-[#1D1F24] p-5"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-[#111113] p-3">
                  <Icon className={item.color} />
                </div>

                <div>
                  <p className="text-sm text-zinc-500">
                    {item.title}
                  </p>

                  <h3 className="font-semibold">
                    {item.value}
                  </h3>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RevenueInsights;