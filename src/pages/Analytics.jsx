import AnalyticsStats from "../components/analytics/AnalyticsStats";
import RevenueComparison from "../components/analytics/RevenueComparison";
import RevenueBreakdown from "../components/analytics/RevenueBreakdown";
import GrowthChart from "../components/analytics/GrowthChart";

const Analytics = () => {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Analytics
        </p>

        <h1 className="mt-2 text-4xl font-bold">
          Business Intelligence
        </h1>

        <p className="mt-2 max-w-2xl text-zinc-400">
          Explore revenue trends, customer growth, profitability, and
          business performance through interactive analytics.
        </p>
      </div>

      <AnalyticsStats />

      <RevenueComparison />

      <div className="grid gap-8 xl:grid-cols-2">
        <RevenueBreakdown />
        <GrowthChart />
      </div>
    </div>
  );
};

export default Analytics;