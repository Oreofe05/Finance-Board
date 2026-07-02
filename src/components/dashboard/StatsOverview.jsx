const stats = [
  {
    label: "Total Revenue",
    value: "$4.28M",
  },
  {
    label: "Active Customers",
    value: "18,942",
  },
  {
    label: "Net Profit",
    value: "$892K",
  },
  {
    label: "Conversion",
    value: "12.6%",
  },
];

const StatsOverview = () => {
  return (
    <section className="grid gap-4 grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/5 bg-[#17181D] p-5"
        >
          <p className="text-sm text-zinc-500">
            {item.label}
          </p>

          <h3 className="mt-3 text-3xl font-bold">
            {item.value}
          </h3>
        </div>
      ))}
    </section>
  );
};

export default StatsOverview;