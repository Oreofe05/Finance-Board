const DashboardHeader = () => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Overview
        </p>

        <h1 className="mt-2 text-4xl font-bold tracking-tight">
          Financial Dashboard
        </h1>

        <p className="mt-2 text-zinc-400">
          Monitor revenue, growth, customer retention, and operational
          performance from a single dashboard.
        </p>
      </div>

      <div className="rounded-2xl border border-white/5 bg-zinc-900 px-5 py-4">
        <p className="text-sm text-zinc-500">Today</p>

        <h3 className="mt-1 font-semibold">
          {today}
        </h3>
      </div>
    </div>
  );
};

export default DashboardHeader;