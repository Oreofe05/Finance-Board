import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatsOverview from "../components/dashboard/StatsOverview";
import MetricsGrid from "../components/dashboard/MetricsGrid";
import RevenueChart from "../components/charts/RevenueChart";
import InsightPanel from "../components/dashboard/InsightPanel";
import ActivityTimeline from "../components/dashboard/ActivityTimeline";

const Dashboard = () => {
  return (
    <div className="space-y-8">
      <DashboardHeader />

      <StatsOverview />

      <MetricsGrid />

      <div className="grid gap-8 xl:grid-cols-[2fr_1fr]">
        <RevenueChart />

        <div className="space-y-8">
          <InsightPanel />
          <ActivityTimeline />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;