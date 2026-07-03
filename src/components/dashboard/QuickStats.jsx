const stats = [
  {
    label: "Active Users",
    value: "8,245",
    color: "text-cyan-400",
  },
  {
    label: "Conversion Rate",
    value: "18.2%",
    color: "text-emerald-400",
  },
  {
    label: "Avg Session",
    value: "12m 48s",
    color: "text-purple-400",
  },
  {
    label: "Server Uptime",
    value: "99.98%",
    color: "text-amber-400",
  },
];

const QuickStats = () => {
  return (
    <section className="rounded-3xl border border-white/5 bg-[#17181D] p-8">
      <h2 className="text-2xl font-bold">
        Quick Statistics
      </h2>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl bg-[#1D1F24] p-5"
          >
            <p className="text-sm text-zinc-500">
              {item.label}
            </p>

            <h3 className={`mt-3 text-3xl font-bold ${item.color}`}>
              {item.value}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default QuickStats;