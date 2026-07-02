const stats = [
  {
    title: "Net Profit",
    value: "$67,000",
    change: "+12.8%",
  },
  {
    title: "Growth Rate",
    value: "24.6%",
    change: "+3.2%",
  },
  {
    title: "Active Clients",
    value: "8,245",
    change: "+16%",
  },
  {
    title: "Avg Revenue",
    value: "$1,428",
    change: "+9.5%",
  },
];

const AnalyticsStats = () => {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-3xl border border-white/5 bg-[#17181D] p-6"
        >
          <p className="text-sm text-zinc-500">
            {item.title}
          </p>

          <h2 className="mt-4 text-3xl font-bold">
            {item.value}
          </h2>

          <p className="mt-3 text-emerald-400">
            {item.change}
          </p>
        </div>
      ))}
    </section>
  );
};

export default AnalyticsStats;