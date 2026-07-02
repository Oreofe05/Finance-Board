import MetricCard from "./MetricCard";
import { metrics } from "../../data/dashboard";

const MetricsGrid = () => {
  return (
    <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <MetricCard
          key={metric.id}
          metric={metric}
        />
      ))}
    </section>
  );
};

export default MetricsGrid;