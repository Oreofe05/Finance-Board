import TimeframeSelector from "./TimeframeSelector";

const ChartHeader = ({ timeframe, setTimeframe }) => {
  return (
    <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">
          Analytics
        </p>

        <h2 className="mt-2 text-2xl font-bold">
          Revenue Overview
        </h2>

        <p className="mt-2 text-zinc-400">
          Revenue growth over time.
        </p>
      </div>

      <TimeframeSelector
        active={timeframe}
        onChange={setTimeframe}
      />
    </div>
  );
};

export default ChartHeader;